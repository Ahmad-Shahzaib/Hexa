<?php

namespace App\Services;

class PermissionRegistry
{
    /**
     * Grouped permissions definitions for Filament checkbox grids.
     */
    public static function getGrouped(): array
    {
        $isAr = app()->getLocale() === 'ar';

        return [
            'pages' => [
                'title' => $isAr ? 'الصفحات والمحتوى' : 'Pages & Content',
                'description' => $isAr ? 'التحكم في محتوى صفحات الموقع الرئيسية والفرعية' : 'Manage public website page contents and section builders',
                'icon' => 'heroicon-o-document-text',
                'permissions' => [
                    'view_pages' => [
                        'label' => $isAr ? 'استعراض أقسام الصفحات' : 'View Page Sections',
                        'description' => $isAr ? 'الاطلاع على محتوى وأقسام الموقع' : 'Access page sections list',
                    ],
                    'edit_home_sections' => [
                        'label' => $isAr ? 'تعديل أقسام الصفحة الرئيسية' : 'Edit Home Page Sections',
                        'description' => $isAr ? 'الهيرو، الركائز، الفئات المميزة، الختم، الاستشارة' : 'Hero, Pillars, Teaser, Warranty, Consultation',
                    ],
                    'edit_about_sections' => [
                        'label' => $isAr ? 'تعديل أقسام صفحة من نحن' : 'Edit About Us Sections',
                        'description' => $isAr ? 'الرؤية، الرسالة، خطوط الإنتاج والتقنيات' : 'Mission, Values, Manufacturing, CTA',
                    ],
                    'edit_contact_sections' => [
                        'label' => $isAr ? 'تعديل أقسام صفحة اتصل بنا' : 'Edit Contact Us Sections',
                        'description' => $isAr ? 'معلومات التواصل، المقر الرئيسي، الفروع' : 'HQ address, phones, working hours',
                    ],
                    'edit_distributor_sections' => [
                        'label' => $isAr ? 'تعديل أقسام برنامج الموزعين' : 'Edit Distributor Sections',
                        'description' => $isAr ? 'شروط ومزايا الانضمام لشبكة الموزعين' : 'Distributor program overview and benefits',
                    ],
                ],
            ],

            'products' => [
                'title' => $isAr ? 'المنتجات والكتالوج' : 'Products & Catalog',
                'description' => $isAr ? 'إدارة كتالوج المنتجات والمواصفات والموديلات' : 'Manage products, technical specs, and categories',
                'icon' => 'heroicon-o-cube',
                'permissions' => [
                    'view_products' => [
                        'label' => $isAr ? 'استعراض المنتجات' : 'View Products',
                        'description' => $isAr ? 'الاطلاع على كتالوج المنتجات والمواصفات' : 'View full product catalog',
                    ],
                    'create_products' => [
                        'label' => $isAr ? 'إضافة منتجات جديدة' : 'Create Products',
                        'description' => $isAr ? 'إنشاء بطاقات منتجات جديدة ورفع المواصفات' : 'Add new products to catalog',
                    ],
                    'edit_products' => [
                        'label' => $isAr ? 'تعديل المنتجات' : 'Edit Products',
                        'description' => $isAr ? 'تعديل الأسماء، الموديلات، الجداول الفنية والملفات' : 'Update specs, files, datasheets',
                    ],
                    'delete_products' => [
                        'label' => $isAr ? 'حذف المنتجات' : 'Delete Products',
                        'description' => $isAr ? 'حذف منتجات من الكتالوج نهائياً' : 'Permanently remove products',
                    ],
                    'manage_categories' => [
                        'label' => $isAr ? 'إدارة تصنيفات المنتجات' : 'Manage Categories',
                        'description' => $isAr ? 'إضافة وتعديل التصنيفات الرئيسية والفرعية' : 'Create and reorder product categories',
                    ],
                ],
            ],

            'crm' => [
                'title' => $isAr ? 'إدارة العملاء والمشاريع (CRM)' : 'CRM & Inquiries',
                'description' => $isAr ? 'متابعة طلبات التسعير، الموزعين، والمشاريع' : 'Manage consultation quotes, dealer requests, and portfolio',
                'icon' => 'heroicon-o-funnel',
                'permissions' => [
                    'view_quotes' => [
                        'label' => $isAr ? 'استعراض طلبات الاستشارة والتسعير' : 'View Quotes & Inquiries',
                        'description' => $isAr ? 'الاطلاع على طلبات التسعير والملفات المرفقة' : 'View quotation requests and attachments',
                    ],
                    'manage_quotes' => [
                        'label' => $isAr ? 'معالجة وتحديث حالة الاستفسارات' : 'Manage Quote Status & CRM',
                        'description' => $isAr ? 'تغيير الحالة (جديد، تم التواصل، تسعير، ملغى) وإضافة ملاحظات' : 'Update lead status and internal sales notes',
                    ],
                    'manage_dealers' => [
                        'label' => $isAr ? 'إدارة طلبات الموزعين المعتمدين' : 'Manage Dealer Applications',
                        'description' => $isAr ? 'مراجعة السجلات والشهادات والموافقة على الموزعين' : 'Review CR, VAT certificates, approve dealers',
                    ],
                    'view_projects' => [
                        'label' => $isAr ? 'استعراض المشاريع المنجزة' : 'View Projects',
                        'description' => $isAr ? 'الاطلاع على قائمة المشاريع وقطاعاتها' : 'View reference project showcase',
                    ],
                    'manage_projects' => [
                        'label' => $isAr ? 'إضافة وتعديل المشاريع' : 'Manage Projects',
                        'description' => $isAr ? 'إضافة مشاريع جديدة وصور ومعالم المشروع' : 'Create and edit portfolio landmarks',
                    ],
                ],
            ],

            'articles' => [
                'title' => $isAr ? 'النشرة الهندسية (المقالات)' : 'Engineering Bulletin',
                'description' => $isAr ? 'المقالات والأدلة الفنية لكود البناء والتهوية' : 'Publish technical articles and engineering guides',
                'icon' => 'heroicon-o-newspaper',
                'permissions' => [
                    'view_articles' => [
                        'label' => $isAr ? 'استعراض المقالات' : 'View Articles',
                        'description' => $isAr ? 'قراءة مسودات ومقالات النشرة الهندسية' : 'Read engineering bulletin posts',
                    ],
                    'create_articles' => [
                        'label' => $isAr ? 'كتابة مقال جديد' : 'Create Articles',
                        'description' => $isAr ? 'إنشاء وصياغة مقالات تقنية جديدة' : 'Draft new technical articles',
                    ],
                    'edit_articles' => [
                        'label' => $isAr ? 'تعديل المقالات' : 'Edit Articles',
                        'description' => $isAr ? 'تحديث النصوص والصور والمصطلحات الهندسية' : 'Update content and technical figures',
                    ],
                    'publish_articles' => [
                        'label' => $isAr ? 'نشر وإلغاء نشر المقالات' : 'Publish / Unpublish Articles',
                        'description' => $isAr ? 'التحكم في ظهور المقال على الموقع العام' : 'Toggle public visibility',
                    ],
                    'delete_articles' => [
                        'label' => $isAr ? 'حذف المقالات' : 'Delete Articles',
                        'description' => $isAr ? 'حذف مقالات من النشرة الهندسية' : 'Permanently remove articles',
                    ],
                ],
            ],

            'system' => [
                'title' => $isAr ? 'النظام وحاسبة تدفق الهواء' : 'System & Calculator',
                'description' => $isAr ? 'إعدادات المنصة وإعدادات حاسبة CFM' : 'Global settings, media assets, CFM configuration',
                'icon' => 'heroicon-o-cog-6-tooth',
                'permissions' => [
                    'manage_settings' => [
                        'label' => $isAr ? 'إدارة إعدادات الموقع' : 'Manage Site Settings',
                        'description' => $isAr ? 'بيانات الهوية والشعارات وأرقام الهواتف ووسائل التواصل' : 'Logos, contacts, social media, SEO',
                    ],
                    'manage_calculator_config' => [
                        'label' => $isAr ? 'إعدادات حاسبة تدفق الهواء (CFM)' : 'Manage CFM Calculator Config',
                        'description' => $isAr ? 'معايير التهوية وتعيين الموديلات التلقائي' : 'Air change rates, room presets, model mappings',
                    ],
                    'manage_media' => [
                        'label' => $isAr ? 'إدارة مكتبة الوسائط' : 'Manage Media Assets',
                        'description' => $isAr ? 'رفع وحذف وتصفح ملفات الوسائط ومقاطع الفيديو' : 'Manage media uploads and technical diagrams',
                    ],
                ],
            ],

            'users' => [
                'title' => $isAr ? 'إدارة المستخدمين' : 'User Management',
                'description' => $isAr ? 'التحكم في الموظفين والأدوار والعملاء المسجلين' : 'Manage staff accounts, roles, permissions, customers',
                'icon' => 'heroicon-o-users',
                'permissions' => [
                    'view_internal_users' => [
                        'label' => $isAr ? 'استعراض حسابات فريق العمل' : 'View Staff Members',
                        'description' => $isAr ? 'الاطلاع على قائمة موظفي النظام' : 'View internal staff list',
                    ],
                    'manage_internal_users' => [
                        'label' => $isAr ? 'إضافة وتعديل وتعطيل الموظفين' : 'Manage Staff Accounts',
                        'description' => $isAr ? 'إنشاء حسابات الموظفين وتعديل بياناتهم وتعطيلهم' : 'Create, edit, toggle active status',
                    ],
                    'manage_roles_permissions' => [
                        'label' => $isAr ? 'إدارة الأدوار والصلاحيات' : 'Manage Roles & Permissions',
                        'description' => $isAr ? 'إنشاء أدوار جديدة وتعيين الصلاحيات بالكامل' : 'Create and configure custom roles & permissions',
                    ],
                    'view_external_customers' => [
                        'label' => $isAr ? 'استعراض العملاء المسجلين' : 'View External Customers',
                        'description' => $isAr ? 'الاطلاع على بيانات العملاء واستفساراتهم وحساباتهم' : 'View registered customer profiles and CRM',
                    ],
                    'manage_external_customers' => [
                        'label' => $isAr ? 'حظر وتعطيل العملاء' : 'Block & Manage Customers',
                        'description' => $isAr ? 'تعطيل حسابات العملاء غير المرغوب بها' : 'Toggle customer active / blocked status',
                    ],
                ],
            ],
        ];
    }

    /**
     * Get all permission keys as a flat array.
     */
    public static function allKeys(): array
    {
        $keys = [];
        foreach (self::getGrouped() as $group) {
            foreach (array_keys($group['permissions']) as $key) {
                $keys[] = $key;
            }
        }
        return $keys;
    }

    /**
     * Flattened associative list of [key => label] for simple select / checkbox fields.
     */
    public static function flatOptions(): array
    {
        $options = [];
        foreach (self::getGrouped() as $group) {
            foreach ($group['permissions'] as $key => $info) {
                $options[$key] = $info['label'];
            }
        }
        return $options;
    }

    /**
     * Default permissions assigned to core system roles.
     */
    public static function defaultRolePermissions(string $role): array
    {
        return match ($role) {
            'admin' => self::allKeys(),
            'content_editor' => [
                'view_pages', 'edit_home_sections', 'edit_about_sections', 'edit_contact_sections', 'edit_distributor_sections',
                'view_products', 'create_products', 'edit_products', 'manage_categories',
                'view_projects', 'manage_projects',
                'view_articles',
                'manage_media',
            ],
            'sales' => [
                'view_quotes', 'manage_quotes', 'manage_dealers',
                'view_projects',
                'view_products',
                'view_external_customers',
            ],
            'author' => [
                'view_articles', 'create_articles', 'edit_articles', 'publish_articles',
            ],
            default => [],
        };
    }
}
