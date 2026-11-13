<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Mail\CustomerEmailVerificationMail;
use App\Mail\CustomerPasswordResetMail;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class CustomerAuthController extends Controller
{
    /**
     * Register a new external customer and send an email verification link.
     */
    public function register(Request $request): JsonResponse
    {
        if ($request->has('email')) {
            $request->merge([
                'email' => strtolower(trim((string) $request->input('email'))),
            ]);
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'company' => ['nullable', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
            'password' => ['required', 'string', 'min:6'],
        ], [
            'name.required' => 'الاسم مطلوب / Full name is required',
            'email.required' => 'البريد الإلكتروني مطلوب / Email is required',
            'email.unique' => 'هذا البريد الإلكتروني مسجل مسبقاً / This email is already registered',
            'phone.required' => 'رقم الجوال مطلوب / Phone number is required',
            'password.required' => 'كلمة المرور مطلوبة / Password is required',
            'password.min' => 'يجب أن لا تقل كلمة المرور عن 6 أحرف / Password must be at least 6 characters',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => strtolower(trim($validated['email'])),
            'company' => $validated['company'] ?? null,
            'phone' => $validated['phone'],
            'password' => Hash::make($validated['password']),
            'user_type' => User::TYPE_EXTERNAL,
            'role' => User::ROLE_CUSTOMER,
            'is_active' => true,
            'email_verified_at' => null,
            'last_login_at' => null,
        ]);

        $mailSent = $this->sendVerificationEmail($user, $request);

        return response()->json([
            'success' => true,
            'requires_verification' => true,
            'mail_sent' => $mailSent,
            'email' => $user->email,
            'message' => $mailSent
                ? 'تم إنشاء حسابك وإرسال رابط التفعيل إلى بريدك الإلكتروني. يرجى تأكيد البريد قبل تسجيل الدخول / Account created and verification link sent to your email. Please verify your email before signing in.'
                : 'تم إنشاء حسابك، لكن تعذر إرسال بريد التفعيل حالياً. يرجى الضغط على إعادة إرسال رابط التفعيل / Account created, but we could not send the verification email right now. Please try resending the verification link.',
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'company' => $user->company,
                'phone' => $user->phone,
                'user_type' => $user->user_type,
                'role' => $user->role,
                'created_at' => $user->created_at->toIso8601String(),
            ],
        ], 201);
    }

    /**
     * Log in an existing external customer.
     */
    public function login(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ], [
            'email.required' => 'البريد الإلكتروني مطلوب / Email is required',
            'password.required' => 'كلمة المرور مطلوبة / Password is required',
        ]);

        $email = strtolower(trim($validated['email']));
        $user = User::where('email', $email)->first();

        if (! $user || ! Hash::check($validated['password'], $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'بيانات الدخول غير صحيحة، يرجى التأكد من البريد وكلمة المرور / Invalid email or password',
            ], 422);
        }

        // Check if customer is deactivated/blocked
        if (! $user->is_active) {
            return response()->json([
                'success' => false,
                'message' => 'تم تعطيل هذا الحساب. يرجى التواصل مع إدارة هيكسا لمعرفة التفاصيل / Your account has been deactivated. Please contact support.',
            ], 403);
        }

        // Require verified email before issuing login token
        if (is_null($user->email_verified_at)) {
            return response()->json([
                'success' => false,
                'requires_verification' => true,
                'email' => $user->email,
                'message' => 'يرجى تفعيل بريدك الإلكتروني أولاً عبر الرابط المرسل إليك قبل تسجيل الدخول / Please verify your email address first via the link sent to your inbox before signing in.',
            ], 403);
        }

        $user->last_login_at = now();
        $user->save();

        // Remove old tokens to prevent bloat (optional single-device or keep multi)
        $token = $user->createToken('customer_auth_token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'تم تسجيل الدخول بنجاح / Logged in successfully',
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'company' => $user->company,
                'phone' => $user->phone,
                'user_type' => $user->user_type,
                'role' => $user->role,
                'created_at' => $user->created_at->toIso8601String(),
            ],
        ]);
    }

    /**
     * Verify a customer's email address using a signed link.
     */
    public function verifyEmail(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'id' => ['required', 'integer'],
            'hash' => ['required', 'string'],
            'expires' => ['required', 'integer'],
            'signature' => ['required', 'string'],
        ]);

        $user = User::find((int) $validated['id']);

        if (! $user) {
            return response()->json([
                'success' => false,
                'message' => 'المستخدم غير موجود / User account not found',
            ], 404);
        }

        $expectedHash = sha1(strtolower(trim($user->email)));
        $expectedSignature = $this->buildVerificationSignature(
            $user->id,
            $expectedHash,
            (int) $validated['expires']
        );

        if (
            ! hash_equals($expectedHash, (string) $validated['hash']) ||
            ! hash_equals($expectedSignature, (string) $validated['signature'])
        ) {
            return response()->json([
                'success' => false,
                'message' => 'رابط التفعيل غير صالح / Invalid verification link',
            ], 422);
        }

        if ((int) $validated['expires'] < now()->timestamp) {
            return response()->json([
                'success' => false,
                'expired' => true,
                'email' => $user->email,
                'message' => 'انتهت صلاحية رابط التفعيل. يرجى طلب رابط جديد / This verification link has expired. Please request a new one.',
            ], 422);
        }

        if (! is_null($user->email_verified_at)) {
            return response()->json([
                'success' => true,
                'verified' => true,
                'already_verified' => true,
                'email' => $user->email,
                'message' => 'بريدك الإلكتروني مفعل مسبقاً، يمكنك تسجيل الدخول الآن / Your email is already verified. You can sign in now.',
            ]);
        }

        $user->email_verified_at = now();
        $user->save();

        return response()->json([
            'success' => true,
            'verified' => true,
            'already_verified' => false,
            'email' => $user->email,
            'message' => 'تم تفعيل بريدك الإلكتروني بنجاح! يمكنك الآن تسجيل الدخول / Email verified successfully! You can now sign in.',
        ]);
    }

    /**
     * Resend the email verification link to an unverified customer.
     */
    public function resendVerification(Request $request): JsonResponse
    {
        if ($request->has('email')) {
            $request->merge([
                'email' => strtolower(trim((string) $request->input('email'))),
            ]);
        }

        $validated = $request->validate([
            'email' => ['required', 'string', 'email', 'max:255'],
        ], [
            'email.required' => 'البريد الإلكتروني مطلوب / Email is required',
            'email.email' => 'يرجى إدخال بريد إلكتروني صحيح / Please enter a valid email address',
        ]);

        $user = User::where('email', $validated['email'])->first();

        if (! $user) {
            return response()->json([
                'success' => false,
                'message' => 'لا يوجد حساب مسجل بهذا البريد الإلكتروني / No account found with this email address',
            ], 404);
        }

        if (! $user->is_active) {
            return response()->json([
                'success' => false,
                'message' => 'تم تعطيل هذا الحساب / Your account has been deactivated',
            ], 403);
        }

        if (! is_null($user->email_verified_at)) {
            return response()->json([
                'success' => true,
                'already_verified' => true,
                'email' => $user->email,
                'message' => 'هذا الحساب مفعل مسبقاً. يمكنك تسجيل الدخول الآن / This email is already verified. You can sign in now.',
            ]);
        }

        $mailSent = $this->sendVerificationEmail($user, $request);

        if (! $mailSent) {
            return response()->json([
                'success' => false,
                'mail_sent' => false,
                'email' => $user->email,
                'message' => 'تعذر إرسال بريد التفعيل حالياً. يرجى المحاولة مرة أخرى لاحقاً / Unable to send verification email right now. Please try again shortly.',
            ], 500);
        }

        return response()->json([
            'success' => true,
            'mail_sent' => true,
            'email' => $user->email,
            'message' => 'تم إعادة إرسال رابط التفعيل إلى بريدك الإلكتروني / A new verification link has been sent to your email.',
        ]);
    }

    private function buildVerificationSignature(int $userId, string $emailHash, int $expires): string
    {
        return hash_hmac('sha256', "{$userId}|{$emailHash}|{$expires}", (string) config('app.key'));
    }

    public function resolveFrontendUrl(?Request $request = null): string
    {
        // 1. Primary source of truth: FRONTEND_URL configured in .env / config
        $configured = trim((string) config('frontend.url', env('FRONTEND_URL', '')));
        if (!empty($configured) && filter_var($configured, FILTER_VALIDATE_URL)) {
            return rtrim($configured, '/');
        }

        // 2. Fallback: inspect request Origin / Referer if FRONTEND_URL is not configured
        $request = $request ?? request();
        if ($request) {
            $origin = $request->header('Origin') ?: $request->header('X-Frontend-Url');
            if (empty($origin)) {
                $referer = (string) $request->header('Referer');
                if (!empty($referer) && filter_var($referer, FILTER_VALIDATE_URL)) {
                    $parsed = parse_url($referer);
                    if (!empty($parsed['scheme']) && !empty($parsed['host'])) {
                        $origin = $parsed['scheme'] . '://' . $parsed['host'] . (!empty($parsed['port']) ? ':' . $parsed['port'] : '');
                    }
                }
            }

            if (!empty($origin) && filter_var($origin, FILTER_VALIDATE_URL)) {
                $host = parse_url($origin, PHP_URL_HOST);
                if ($host && (str_ends_with($host, 'vercel.app') || str_contains($host, 'hex') || in_array($host, ['localhost', '127.0.0.1']))) {
                    return rtrim($origin, '/');
                }
            }
        }

        return 'https://hexa-fawn.vercel.app';
    }

    public function buildVerificationUrl(User $user, ?Request $request = null): string
    {
        $expires = now()->addHours(24)->timestamp;
        $emailHash = sha1(strtolower(trim($user->email)));
        $signature = $this->buildVerificationSignature($user->id, $emailHash, $expires);
        $frontendUrl = $this->resolveFrontendUrl($request);

        return $frontendUrl . '/verify-email?' . http_build_query([
            'id' => $user->id,
            'hash' => $emailHash,
            'expires' => $expires,
            'signature' => $signature,
        ]);
    }

    private function sendVerificationEmail(User $user, ?Request $request = null): bool
    {
        try {
            $verificationUrl = $this->buildVerificationUrl($user, $request);
            Mail::to($user->email)->send(new CustomerEmailVerificationMail($user, $verificationUrl));
            return true;
        } catch (\Throwable $e) {
            Log::error('Customer verification email failed: ' . $e->getMessage(), [
                'user_id' => $user->id,
                'email' => $user->email,
            ]);
            return false;
        }
    }

    /**
     * Send a password reset link to the customer's email address.
     */
    public function forgotPassword(Request $request): JsonResponse
    {
        if ($request->has('email')) {
            $request->merge([
                'email' => strtolower(trim((string) $request->input('email'))),
            ]);
        }

        $validated = $request->validate([
            'email' => ['required', 'string', 'email', 'max:255'],
        ], [
            'email.required' => 'البريد الإلكتروني مطلوب / Email is required',
            'email.email' => 'يرجى إدخال بريد إلكتروني صحيح / Please enter a valid email address',
        ]);

        $email = $validated['email'];
        $user = User::where('email', $email)->first();

        if (! $user) {
            return response()->json([
                'success' => false,
                'message' => 'لا يوجد حساب مسجل بهذا البريد الإلكتروني / No account found with this email address',
            ], 404);
        }

        if (! $user->is_active) {
            return response()->json([
                'success' => false,
                'message' => 'تم تعطيل هذا الحساب. يرجى التواصل مع إدارة هيكسا / Your account has been deactivated. Please contact support.',
            ], 403);
        }

        $plainToken = Str::random(64);
        DB::table('password_reset_tokens')->updateOrInsert(
            ['email' => $email],
            [
                'token' => Hash::make($plainToken),
                'created_at' => now(),
            ]
        );

        $resetUrl = $this->buildPasswordResetUrl($user, $plainToken, $request);

        try {
            Mail::to($user->email)->send(new CustomerPasswordResetMail($user, $resetUrl));
            $mailSent = true;
        } catch (\Throwable $e) {
            Log::error('Customer password reset email failed: ' . $e->getMessage(), [
                'user_id' => $user->id,
                'email' => $user->email,
            ]);
            $mailSent = false;
        }

        if (! $mailSent) {
            return response()->json([
                'success' => false,
                'mail_sent' => false,
                'email' => $user->email,
                'message' => 'تعذر إرسال رابط إعادة تعيين كلمة المرور حالياً. يرجى المحاولة مرة أخرى لاحقاً / Unable to send password reset email right now. Please try again shortly.',
            ], 500);
        }

        return response()->json([
            'success' => true,
            'mail_sent' => true,
            'email' => $user->email,
            'message' => 'تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني / A password reset link has been sent to your email address.',
        ]);
    }

    /**
     * Reset a customer's password using a valid token from their email.
     */
    public function resetPassword(Request $request): JsonResponse
    {
        if ($request->has('email')) {
            $request->merge([
                'email' => strtolower(trim((string) $request->input('email'))),
            ]);
        }

        $validated = $request->validate([
            'email' => ['required', 'string', 'email', 'max:255'],
            'token' => ['required', 'string'],
            'password' => ['required', 'string', 'min:6', 'confirmed'],
        ], [
            'email.required' => 'البريد الإلكتروني مطلوب / Email is required',
            'email.email' => 'يرجى إدخال بريد إلكتروني صحيح / Please enter a valid email address',
            'token.required' => 'رمز إعادة التعيين مطلوب / Reset token is required',
            'password.required' => 'كلمة المرور الجديدة مطلوبة / New password is required',
            'password.min' => 'يجب أن لا تقل كلمة المرور عن 6 أحرف / Password must be at least 6 characters',
            'password.confirmed' => 'كلمتا المرور غير متطابقتين / Passwords do not match',
        ]);

        $email = $validated['email'];
        $record = DB::table('password_reset_tokens')->where('email', $email)->first();

        if (! $record || ! Hash::check($validated['token'], $record->token)) {
            return response()->json([
                'success' => false,
                'message' => 'رابط إعادة تعيين كلمة المرور غير صالح أو تم استخدامه مسبقاً / This password reset link is invalid or has already been used.',
            ], 422);
        }

        $expiresAt = Carbon::parse($record->created_at)->addMinutes(60);
        if ($expiresAt->isPast()) {
            DB::table('password_reset_tokens')->where('email', $email)->delete();
            return response()->json([
                'success' => false,
                'expired' => true,
                'message' => 'انتهت صلاحية رابط إعادة تعيين كلمة المرور. يرجى طلب رابط جديد / This password reset link has expired. Please request a new one.',
            ], 422);
        }

        $user = User::where('email', $email)->first();
        if (! $user) {
            return response()->json([
                'success' => false,
                'message' => 'المستخدم غير موجود / User account not found',
            ], 404);
        }

        if (! $user->is_active) {
            return response()->json([
                'success' => false,
                'message' => 'تم تعطيل هذا الحساب / Your account has been deactivated',
            ], 403);
        }

        $user->password = Hash::make($validated['password']);
        if (is_null($user->email_verified_at)) {
            $user->email_verified_at = now();
        }
        $user->save();

        DB::table('password_reset_tokens')->where('email', $email)->delete();
        $user->tokens()->delete();

        return response()->json([
            'success' => true,
            'email' => $user->email,
            'message' => 'تم إعادة تعيين كلمة المرور بنجاح! يمكنك الآن تسجيل الدخول بكلمة المرور الجديدة / Your password has been reset successfully! You can now sign in with your new password.',
        ]);
    }

    public function buildPasswordResetUrl(User $user, string $plainToken, ?Request $request = null): string
    {
        $frontendUrl = $this->resolveFrontendUrl($request);

        return $frontendUrl . '/reset-password?' . http_build_query([
            'token' => $plainToken,
            'email' => strtolower(trim($user->email)),
        ]);
    }

    /**
     * Get current authenticated customer profile and stats.
     */
    public function me(Request $request): JsonResponse
    {
        $user = $request->user();

        if (! $user->is_active) {
            return response()->json([
                'success' => false,
                'message' => 'تم تعطيل الحساب / Account is deactivated',
            ], 403);
        }

        return response()->json([
            'success' => true,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'company' => $user->company,
                'phone' => $user->phone,
                'user_type' => $user->user_type,
                'role' => $user->role,
                'quotes_count' => $user->quotes()->count(),
                'saved_calculations_count' => $user->savedCalculations()->count(),
                'created_at' => $user->created_at->toIso8601String(),
                'last_login_at' => $user->last_login_at?->toIso8601String(),
            ],
        ]);
    }

    /**
     * Logout and revoke customer token.
     */
    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()?->delete();

        return response()->json([
            'success' => true,
            'message' => 'تم تسجيل الخروج بنجاح / Successfully logged out',
        ]);
    }
}
