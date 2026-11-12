<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use App\Services\PermissionRegistry;
use Illuminate\Database\Seeder;

class RolePermissionSeeder extends Seeder
{
    /**
     * Seed predefined roles with default permissions.
     */
    public function run(): void
    {
        $roles = [
            [
                'name' => 'admin',
                'label_ar' => 'مدير النظام (كامل الصلاحيات)',
                'label_en' => 'System Administrator (Full Access)',
                'description' => 'الوصول الكامل لجميع أقسام المنصة وإدارة المستخدمين والإعدادات والنسخ الاحتياطي',
                'is_system' => true,
                'permissions' => PermissionRegistry::allKeys(),
            ],
            [
                'name' => 'content_editor',
                'label_ar' => 'محرر محتوى (الصفحات والمنتجات)',
                'label_en' => 'Content Editor (Pages & Products)',
                'description' => 'إدارة ونشر وتعديل محتوى صفحات الموقع وكتالوج المنتجات وتصنيفاتها والمشاريع',
                'is_system' => true,
                'permissions' => PermissionRegistry::defaultRolePermissions('content_editor'),
            ],
            [
                'name' => 'sales',
                'label_ar' => 'مسؤول مبيعات (CRM والاستفسارات)',
                'label_en' => 'Sales Specialist (CRM & Inquiries)',
                'description' => 'متابعة طلبات عروض الأسعار، طلبات الموزعين المعتمدين وسجل العملاء',
                'is_system' => true,
                'permissions' => PermissionRegistry::defaultRolePermissions('sales'),
            ],
            [
                'name' => 'author',
                'label_ar' => 'كاتب تقني (النشرة الهندسية)',
                'label_en' => 'Technical Author (Engineering Bulletin)',
                'description' => 'كتابة وصياغة ونشر المقالات والأدلة الهندسية في النشرة الفنية لكود البناء',
                'is_system' => true,
                'permissions' => PermissionRegistry::defaultRolePermissions('author'),
            ],
        ];

        foreach ($roles as $r) {
            $role = Role::updateOrCreate(
                ['name' => $r['name']],
                $r
            );

            // Link existing internal users to role_id
            User::where('role', $r['name'])
                ->where('user_type', User::TYPE_INTERNAL)
                ->update(['role_id' => $role->id]);
        }
    }
}
