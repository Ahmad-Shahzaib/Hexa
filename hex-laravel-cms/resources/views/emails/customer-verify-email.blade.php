<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>تفعيل حسابك في HEX | Verify Your HEX Account</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            background-color: #f1f5f9;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Tahoma, Arial, sans-serif;
            color: #1e293b;
            -webkit-font-smoothing: antialiased;
        }
        .wrapper {
            width: 100%;
            table-layout: fixed;
            background-color: #f1f5f9;
            padding: 30px 10px;
        }
        .main-card {
            max-width: 620px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 14px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.07);
            border: 1px solid #e2e8f0;
        }
        .top-accent {
            height: 6px;
            background: linear-gradient(90deg, #e51924 0%, #ff4d4d 50%, #e51924 100%);
        }
        .header {
            background-color: #0f172a;
            padding: 26px 32px;
            text-align: right;
            border-bottom: 1px solid #1e293b;
        }
        .brand-title {
            color: #ffffff;
            font-size: 24px;
            font-weight: 800;
            letter-spacing: 0.5px;
            margin: 0;
        }
        .brand-subtitle {
            color: #e51924;
            font-size: 11.5px;
            font-weight: 700;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            margin-top: 5px;
        }
        .content {
            padding: 32px;
        }
        .badge {
            display: inline-block;
            padding: 6px 14px;
            border-radius: 999px;
            background-color: #fef2f2;
            color: #b91c1c;
            font-size: 12px;
            font-weight: 700;
            border: 1px solid #fecaca;
            margin-bottom: 16px;
        }
        .heading {
            font-size: 20px;
            font-weight: 800;
            color: #0f172a;
            margin: 0 0 10px;
        }
        .text {
            font-size: 14.5px;
            line-height: 1.7;
            color: #475569;
            margin: 0 0 18px;
        }
        .cta-wrap {
            text-align: center;
            margin: 26px 0;
        }
        .cta-button {
            display: inline-block;
            background-color: #e51924;
            color: #ffffff !important;
            text-decoration: none;
            font-weight: 700;
            font-size: 15px;
            padding: 14px 28px;
            border-radius: 10px;
        }
        .divider {
            height: 1px;
            background-color: #e2e8f0;
            margin: 26px 0;
        }
        .en-section {
            direction: ltr;
            text-align: left;
        }
        .fallback-url {
            word-break: break-all;
            font-size: 12px;
            color: #64748b;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            padding: 12px;
            border-radius: 8px;
        }
        .footer {
            background-color: #f8fafc;
            padding: 18px 32px;
            text-align: center;
            font-size: 12px;
            color: #64748b;
            border-top: 1px solid #e2e8f0;
        }
    </style>
</head>
<body>
    <div class="wrapper">
        <div class="main-card">
            <div class="top-accent"></div>
            <div class="header">
                <p class="brand-title">HEX INDUSTRIAL KSA</p>
                <div class="brand-subtitle">Customer Portal &amp; Engineering Platform</div>
            </div>
            <div class="content">
                <div class="badge">تفعيل البريد الإلكتروني &bull; Email Verification</div>
                <h1 class="heading">مرحباً {{ $user->name }}،</h1>
                <p class="text">
                    شكراً لتسجيلك في بوابة عملاء <strong>HEX</strong>. لتفعيل حسابك والتمكن من تسجيل الدخول واستخدام حاسبة التدفق وطلب عروض الأسعار، يرجى تأكيد بريدك الإلكتروني عبر الضغط على الزر أدناه:
                </p>

                <div class="cta-wrap">
                    <a href="{{ $verificationUrl }}" class="cta-button">
                        تفعيل الحساب الآن &bull; Verify Email Address
                    </a>
                </div>

                <p class="text" style="font-size: 13px;">
                    هذا الرابط صالح لمدة 24 ساعة. إذا لم تقم بإنشاء هذا الحساب، يمكنك تجاهل هذه الرسالة بأمان.
                </p>

                <div class="divider"></div>

                <div class="en-section">
                    <h2 class="heading" style="font-size: 17px;">Hello {{ $user->name }},</h2>
                    <p class="text">
                        Thank you for registering on the <strong>HEX Customer Portal</strong>. Please click the button above to verify your email address. Once verified, you will be redirected to sign in to your account.
                    </p>
                    <p class="text" style="font-size: 12.5px;">
                        If the button does not work, copy and paste the link below into your browser:
                    </p>
                    <div class="fallback-url">{{ $verificationUrl }}</div>
                </div>
            </div>
            <div class="footer">
                &copy; {{ date('Y') }} HEX Industrial KSA. All rights reserved.
            </div>
        </div>
    </div>
</body>
</html>
