<?php

namespace App\Filament\Pages\Auth;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Section;
use Filament\Forms\Form;
use Filament\Pages\Auth\EditProfile as BaseEditProfile;

class EditProfile extends BaseEditProfile
{
    public static function getLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'الملف الشخصي والشعار' : 'Admin Profile & Logo';
    }

    public function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Section::make($isAr ? 'الصورة الرمزية والشعار (Avatar & Logo)' : 'Admin Avatar & Logo')
                    ->description($isAr ? 'يتم عرض هذا الشعار في الشريط العلوي بدلاً من الأحرف الافتراضية (الافتراضي: شعار HEX)' : 'This logo/visual is displayed in the top bar. Default is the HEX official logo.')
                    ->schema([
                        FileUpload::make('avatar_url')
                            ->label($isAr ? 'رفع الشعار أو الصورة الشخصية' : 'Upload Avatar / Logo')
                            ->avatar()
                            ->image()
                            ->disk('public')
                            ->directory('avatars')
                            ->imageEditor()
                            ->circleCropper()
                            ->helperText($isAr ? 'يمكنك رفع شعار HEX أو أي صورة مخصصة وسيتم تحديثها فورياً في الأعلى.' : 'Upload custom HEX logo or photo. It will update immediately in the top bar.'),
                    ]),

                Section::make($isAr ? 'بيانات الحساب وتسجيل الدخول' : 'Account Credentials')
                    ->schema([
                        $this->getNameFormComponent()
                            ->label($isAr ? 'الاسم' : 'Name'),
                        $this->getEmailFormComponent()
                            ->label($isAr ? 'البريد الإلكتروني' : 'Email Address'),
                        $this->getPasswordFormComponent()
                            ->label($isAr ? 'كلمة المرور الجديدة' : 'New Password'),
                        $this->getPasswordConfirmationFormComponent()
                            ->label($isAr ? 'تأكيد كلمة المرور الجديدة' : 'Confirm New Password'),
                    ]),
            ]);
    }
}
