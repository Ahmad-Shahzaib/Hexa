<?php

namespace App\Support;

use App\Models\Article;
use App\Models\PageSection;
use App\Models\Product;
use App\Models\Setting;

class CmsPreviewMapper
{
    public static function frontendUrl(): string
    {
        return rtrim((string) config('frontend.url', 'http://localhost:3000'), '/');
    }

    public static function pathForPage(string $page): string
    {
        return match ($page) {
            'home' => '/',
            'about' => '/about',
            'catalogue', 'products' => '/products',
            'projects' => '/projects',
            'distributor' => '/distributor',
            'cfm_calculator' => '/cfm-calculator',
            'contact' => '/contact',
            'blog' => '/blog',
            'privacy' => '/privacy',
            default => '/',
        };
    }

    public static function forComponent(object $component): array
    {
        $class = get_class($component);
        $frontendUrl = self::frontendUrl();

        $map = [
            \App\Filament\Pages\Home\HeroSection::class => ['source_key' => 'home_hero', 'page' => 'home', 'section_key' => 'home_hero', 'path' => '/'],
            \App\Filament\Pages\Home\TrustPillarsSection::class => ['source_key' => 'home_engineering_pillars', 'page' => 'home', 'section_key' => 'home_engineering_pillars', 'path' => '/'],
            \App\Filament\Pages\Home\WaterSystemsSection::class => ['source_key' => 'home_water_systems', 'page' => 'home', 'section_key' => 'home_water_systems', 'path' => '/'],
            \App\Filament\Pages\Home\InternalVentilationSection::class => ['source_key' => 'home_internal_ventilation', 'page' => 'home', 'section_key' => 'home_internal_ventilation', 'path' => '/'],
            \App\Filament\Pages\Home\KitchenHoodsSection::class => ['source_key' => 'home_kitchen_hoods', 'page' => 'home', 'section_key' => 'home_kitchen_hoods', 'path' => '/'],
            \App\Filament\Pages\Home\RoofFansSection::class => ['source_key' => 'home_roof_fans', 'page' => 'home', 'section_key' => 'home_roof_fans', 'path' => '/'],
            \App\Filament\Pages\Home\CfmCalculatorSection::class => ['source_key' => 'home_cfm_calculator_teaser', 'page' => 'home', 'section_key' => 'home_cfm_calculator_teaser', 'path' => '/#calculator'],
            \App\Filament\Pages\Home\ConsultationSection::class => ['source_key' => 'home_consultation', 'page' => 'home', 'section_key' => 'home_consultation_form', 'path' => '/#consultation'],
            \App\Filament\Pages\Home\MediaVideoSection::class => ['source_key' => 'home_media_video', 'page' => 'home', 'section_key' => 'home_media_video', 'path' => '/'],
            \App\Filament\Pages\Home\NavbarHeader::class => ['source_key' => 'global_navbar', 'page' => 'home', 'section_key' => 'global_navbar', 'path' => '/'],
            \App\Filament\Pages\Home\FooterLegalSection::class => ['source_key' => 'global_footer', 'page' => 'home', 'section_key' => 'global_footer', 'path' => '/#site-footer'],
            \App\Filament\Pages\Projects\ProjectsHeroSection::class => ['source_key' => 'projects_hero', 'page' => 'projects', 'section_key' => 'projects_hero', 'path' => '/projects'],
            \App\Filament\Pages\Projects\ProjectsLandmarksSection::class => ['source_key' => 'projects_landmarks', 'page' => 'projects', 'section_key' => 'projects_landmarks', 'path' => '/projects'],
            \App\Filament\Pages\Settings\GlobalContactPage::class => ['source_key' => 'global_contact', 'page' => 'contact', 'section_key' => 'contact_info_cards', 'path' => '/contact'],
        ];

        if (isset($map[$class])) {
            return array_merge($map[$class], [
                'frontend_url' => $frontendUrl,
                'record_id' => null,
            ]);
        }

        if (method_exists($component, 'getRecord')) {
            $record = $component->getRecord();
            if ($record instanceof PageSection) {
                return [
                    'source_key' => 'page_section',
                    'page' => $record->page ?: 'home',
                    'section_key' => $record->section_key,
                    'path' => self::pathForPage((string) $record->page),
                    'frontend_url' => $frontendUrl,
                    'record_id' => $record->id,
                ];
            }
            if ($record instanceof Article) {
                return [
                    'source_key' => 'article',
                    'page' => 'blog',
                    'section_key' => $record->slug,
                    'path' => '/blog/' . $record->slug,
                    'frontend_url' => $frontendUrl,
                    'record_id' => $record->id,
                ];
            }
            if ($record instanceof Product) {
                return [
                    'source_key' => 'product',
                    'page' => 'catalogue',
                    'section_key' => $record->slug,
                    'path' => '/products/' . $record->slug,
                    'frontend_url' => $frontendUrl,
                    'record_id' => $record->id,
                ];
            }
        }

        if (str_contains($class, 'CreateArticle')) {
            return [
                'source_key' => 'article',
                'page' => 'blog',
                'section_key' => 'draft-preview',
                'path' => '/blog/draft-preview',
                'frontend_url' => $frontendUrl,
                'record_id' => null,
            ];
        }

        return [
            'source_key' => 'page_section',
            'page' => 'home',
            'section_key' => null,
            'path' => '/',
            'frontend_url' => $frontendUrl,
            'record_id' => null,
        ];
    }

    protected static function listValues(mixed $val): array
    {
        return is_array($val) ? array_values($val) : [];
    }

    protected static function resolveUploadPath(mixed $upload, ?string $fallback): ?string
    {
        if (empty($upload)) {
            return $fallback;
        }
        if (is_array($upload)) {
            $first = reset($upload);
            if (!is_string($first) || str_contains($first, 'livewire-file:')) {
                return $fallback;
            }
            $upload = $first;
        }
        if (!is_string($upload) || str_contains($upload, 'livewire-file:')) {
            return $fallback;
        }
        $trimmed = ltrim($upload, '/');
        if (str_starts_with($trimmed, 'http://') || str_starts_with($trimmed, 'https://') || str_starts_with($trimmed, 'assets/') || str_starts_with($trimmed, 'storage/')) {
            return str_starts_with($trimmed, 'http') ? $trimmed : '/' . $trimmed;
        }
        return '/storage/' . $trimmed;
    }

    protected static function makeSection(string $key, string $page, array $raw, array $meta = [], ?string $mediaUrl = null): array
    {
        return [
            'section_key' => $key,
            'page' => $page,
            'title' => $raw['title_ar'] ?? $raw['title_en'] ?? '',
            'title_ar' => $raw['title_ar'] ?? '',
            'title_en' => $raw['title_en'] ?? '',
            'subtitle' => $raw['subtitle_ar'] ?? $raw['subtitle_en'] ?? '',
            'subtitle_ar' => $raw['subtitle_ar'] ?? '',
            'subtitle_en' => $raw['subtitle_en'] ?? '',
            'content' => $raw['content_ar'] ?? $raw['content_en'] ?? '',
            'content_ar' => $raw['content_ar'] ?? '',
            'content_en' => $raw['content_en'] ?? '',
            'media_url' => $mediaUrl ?? ($raw['media_url'] ?? null),
            'meta' => $meta,
            'is_active' => array_key_exists('is_active', $raw) ? (bool) $raw['is_active'] : true,
        ];
    }

    public static function transformDraft(string $sourceKey, array $raw, ?int $recordId = null): array
    {
        $result = [
            'source_key' => $sourceKey,
            'sections' => [],
            'settings' => null,
            'nav_header' => null,
            'nav_footer' => null,
            'article' => null,
            'product' => null,
        ];

        switch ($sourceKey) {
            case 'home_hero':
                $heroVideo = self::resolveUploadPath($raw['hero_video_upload'] ?? null, $raw['hero_video_url'] ?? '/assets/videos/hex-facility-modern.mp4');
                $heroPoster = self::resolveUploadPath(
                    $raw['hero_poster_upload'] ?? null,
                    self::resolveUploadPath($raw['image_upload'] ?? null, $raw['hero_poster_url'] ?? ($raw['media_url'] ?? '/assets/hero.webp'))
                );
                $bgMode = $raw['hero_bg_mode'] ?? 'video';
                $media = $bgMode === 'static' ? $heroPoster : $heroVideo;
                $meta = [
                    'bg_mode' => $bgMode,
                    'video_url' => $heroVideo,
                    'poster_url' => $heroPoster,
                    'autoplay' => (bool) ($raw['hero_video_autoplay'] ?? true),
                    'loop' => (bool) ($raw['hero_video_loop'] ?? true),
                    'muted' => (bool) ($raw['hero_video_muted'] ?? true),
                    'allow_client_toggle' => (bool) ($raw['hero_allow_client_toggle'] ?? true),
                    'reduced_motion_fallback' => (bool) ($raw['hero_reduced_motion_fallback'] ?? true),
                    'cta_primary' => [
                        'label_ar' => $raw['cta_primary_label_ar'] ?? '',
                        'label_en' => $raw['cta_primary_label_en'] ?? '',
                        'url' => $raw['cta_primary_url'] ?? '/products',
                    ],
                    'cta_secondary' => [
                        'label_ar' => $raw['cta_secondary_label_ar'] ?? '',
                        'label_en' => $raw['cta_secondary_label_en'] ?? '',
                        'url' => $raw['cta_secondary_url'] ?? '/cfm-calculator',
                    ],
                    'hud_metrics' => [
                        'efficiency' => $raw['hud_efficiency'] ?? '98.4%',
                        'max_cfm' => $raw['hud_max_cfm'] ?? '1,300 CFM MAX',
                        'noise' => $raw['hud_noise'] ?? '38 dBA SILENT',
                        'cert' => $raw['hud_cert'] ?? 'SASO ISO-9001 CERTIFIED',
                    ],
                    'trust_anchors' => [
                        ['code' => 'SBC CODE', 'label_ar' => $raw['anchor_1_desc_ar'] ?? '', 'label_en' => $raw['anchor_1_desc_en'] ?? 'SBC 501 Compliant'],
                        ['code' => '5Y WARRANTY', 'label_ar' => $raw['anchor_2_desc_ar'] ?? '', 'label_en' => $raw['anchor_2_desc_en'] ?? '5-Year Direct Warranty'],
                        ['code' => 'EFFICIENCY', 'label_ar' => $raw['anchor_3_desc_ar'] ?? '', 'label_en' => $raw['anchor_3_desc_en'] ?? 'Class A+ Efficiency'],
                    ],
                ];
                $result['sections']['home_hero'] = self::makeSection('home_hero', 'home', $raw, $meta, $media);
                break;

            case 'home_engineering_pillars':
                $meta = [
                    'units_badge_ar' => $raw['units_badge_ar'] ?? '',
                    'units_badge_en' => $raw['units_badge_en'] ?? '',
                    'badges' => self::listValues($raw['badges'] ?? []),
                    'components_strip' => self::listValues($raw['components_strip'] ?? []),
                ];
                $result['sections']['home_engineering_pillars'] = self::makeSection('home_engineering_pillars', 'home', $raw, $meta);
                break;

            case 'home_water_systems':
                $products = [];
                foreach (self::listValues($raw['products'] ?? []) as $prod) {
                    $products[] = array_merge($prod, [
                        'image' => self::resolveUploadPath($prod['image_upload'] ?? null, $prod['image'] ?? '/assets/drain.webp'),
                    ]);
                }
                $meta = [
                    'categories_pills' => self::listValues($raw['categories_pills'] ?? []),
                    'products' => $products,
                ];
                $result['sections']['home_water_systems'] = self::makeSection('home_water_systems', 'home', $raw, $meta);
                break;

            case 'home_internal_ventilation':
                $media = self::resolveUploadPath($raw['image_upload'] ?? null, $raw['media_url'] ?? null);
                $meta = [
                    'secondary_paragraph' => [
                        'ar' => $raw['secondary_paragraph_ar'] ?? '',
                        'en' => $raw['secondary_paragraph_en'] ?? '',
                    ],
                    'spec_cards' => self::listValues($raw['spec_cards'] ?? []),
                    'tag_pills' => self::listValues($raw['tag_pills'] ?? []),
                    'visual_stats' => self::listValues($raw['visual_stats'] ?? []),
                    'models' => self::listValues($raw['models'] ?? []),
                ];
                $result['sections']['home_internal_ventilation'] = self::makeSection('home_internal_ventilation', 'home', $raw, $meta, $media);
                break;

            case 'home_kitchen_hoods':
                $hoods = [];
                foreach (self::listValues($raw['hoods'] ?? []) as $item) {
                    $hoods[] = array_merge($item, [
                        'image' => self::resolveUploadPath($item['image_upload'] ?? null, $item['image'] ?? '/assets/hood-compact.webp'),
                    ]);
                }
                $meta = [
                    'category_tag' => [
                        'ar' => $raw['category_tag_ar'] ?? 'اعتماد تجاري وسكني فاخر',
                        'en' => $raw['category_tag_en'] ?? 'Commercial & residential grade',
                    ],
                    'hoods' => $hoods,
                ];
                $result['sections']['home_kitchen_hoods'] = self::makeSection('home_kitchen_hoods', 'home', $raw, $meta);
                break;

            case 'home_roof_fans':
                $fans = [];
                foreach (self::listValues($raw['fans'] ?? []) as $item) {
                    $fans[] = array_merge($item, [
                        'image' => self::resolveUploadPath($item['image_upload'] ?? null, $item['image'] ?? '/assets/fan-tornado.webp'),
                    ]);
                }
                $meta = [
                    'badge1' => [
                        'ar' => $raw['badge1_ar'] ?? 'أداء شاق',
                        'en' => $raw['badge1_en'] ?? 'HEAVY DUTY',
                    ],
                    'badge2' => [
                        'ar' => $raw['badge2_ar'] ?? 'تهوية صناعية',
                        'en' => $raw['badge2_en'] ?? 'INDUSTRIAL VENTILATION',
                    ],
                    'fans' => $fans,
                    'specs_table' => self::listValues($raw['specs_table'] ?? []),
                ];
                $result['sections']['home_roof_fans'] = self::makeSection('home_roof_fans', 'home', $raw, $meta);
                break;

            case 'home_cfm_calculator_teaser':
                $meta = [
                    'default_presets' => [
                        'length' => (float) ($raw['preset_length'] ?? 4.0),
                        'width' => (float) ($raw['preset_width'] ?? 3.5),
                        'height' => (float) ($raw['preset_height'] ?? 3.0),
                        'ach' => (int) ($raw['preset_ach'] ?? 8),
                    ],
                    'cta' => [
                        'label_ar' => $raw['cta_label_ar'] ?? '',
                        'label_en' => $raw['cta_label_en'] ?? '',
                        'url' => $raw['cta_url'] ?? '/cfm-calculator',
                    ],
                ];
                $result['sections']['home_cfm_calculator_teaser'] = self::makeSection('home_cfm_calculator_teaser', 'home', $raw, $meta);
                break;

            case 'home_consultation':
                $result['sections']['home_warranty_seal'] = [
                    'section_key' => 'home_warranty_seal',
                    'page' => 'home',
                    'title_ar' => $raw['warranty_title_ar'] ?? '',
                    'title_en' => $raw['warranty_title_en'] ?? '',
                    'subtitle_ar' => '5 YEARS IMMEDIATE REPLACEMENT',
                    'subtitle_en' => '5 YEARS IMMEDIATE REPLACEMENT',
                    'content_ar' => $raw['warranty_content_ar'] ?? '',
                    'content_en' => $raw['warranty_content_en'] ?? '',
                    'meta' => [
                        'hotline_number' => $raw['hotline_number'] ?? '',
                        'hotline_label_ar' => $raw['hotline_label_ar'] ?? '',
                        'hotline_label_en' => $raw['hotline_label_en'] ?? 'Engineers Direct Hotline',
                    ],
                    'is_active' => array_key_exists('is_active', $raw) ? (bool) $raw['is_active'] : true,
                ];
                $result['sections']['home_consultation_form'] = [
                    'section_key' => 'home_consultation_form',
                    'page' => 'home',
                    'title_ar' => $raw['form_title_ar'] ?? '',
                    'title_en' => $raw['form_title_en'] ?? '',
                    'subtitle_ar' => $raw['form_subtitle_ar'] ?? '',
                    'subtitle_en' => $raw['form_subtitle_en'] ?? '',
                    'content_ar' => $raw['form_subtitle_ar'] ?? '',
                    'content_en' => $raw['form_subtitle_en'] ?? '',
                    'meta' => ['form_endpoint' => '/api/v1/quotes', 'source' => 'home_consultation'],
                    'is_active' => array_key_exists('is_active', $raw) ? (bool) $raw['is_active'] : true,
                ];
                break;

            case 'home_media_video':
                $videoUrl = self::resolveUploadPath($raw['video_upload'] ?? null, $raw['video_url'] ?? '/assets/videos/hex-engineering-showcase.mp4');
                $posterUrl = self::resolveUploadPath($raw['poster_upload'] ?? null, $raw['poster_url'] ?? '/assets/about-factory.webp');
                $meta = [
                    'video_url' => $videoUrl,
                    'poster_url' => $posterUrl,
                    'badge_sbc' => $raw['badge_sbc'] ?? 'SBC 501',
                    'badge_quality' => $raw['badge_quality'] ?? '1080P HD',
                    'autoplay' => (bool) ($raw['autoplay'] ?? true),
                    'loop' => (bool) ($raw['loop'] ?? true),
                    'muted' => (bool) ($raw['muted'] ?? true),
                    'reduced_motion_fallback' => (bool) ($raw['reduced_motion_fallback'] ?? true),
                    'feature_cards' => [
                        ['icon' => $raw['card_1_icon'] ?? 'verified', 'title_ar' => $raw['card_1_title_ar'] ?? '', 'title_en' => $raw['card_1_title_en'] ?? '', 'desc_ar' => $raw['card_1_desc_ar'] ?? '', 'desc_en' => $raw['card_1_desc_en'] ?? ''],
                        ['icon' => $raw['card_2_icon'] ?? 'precision_manufacturing', 'title_ar' => $raw['card_2_title_ar'] ?? '', 'title_en' => $raw['card_2_title_en'] ?? '', 'desc_ar' => $raw['card_2_desc_ar'] ?? '', 'desc_en' => $raw['card_2_desc_en'] ?? ''],
                        ['icon' => $raw['card_3_icon'] ?? 'graphic_eq', 'title_ar' => $raw['card_3_title_ar'] ?? '', 'title_en' => $raw['card_3_title_en'] ?? '', 'desc_ar' => $raw['card_3_desc_ar'] ?? '', 'desc_en' => $raw['card_3_desc_en'] ?? ''],
                    ],
                ];
                $result['sections']['home_media_video'] = self::makeSection('home_media_video', 'home', $raw, $meta, $videoUrl);
                break;

            case 'global_navbar':
                $logoPath = self::resolveUploadPath($raw['logo_upload'] ?? null, $raw['logo'] ?? '/assets/hex-logo.png');
                $result['nav_header'] = [
                    'brand' => [
                        'logo_dark' => $logoPath,
                        'logo_light' => $logoPath,
                        'tagline_ar' => $raw['tagline_ar'] ?? 'صناعي سعودي',
                        'tagline_en' => $raw['tagline_en'] ?? 'INDUSTRIAL KSA',
                    ],
                    'menu_items' => self::listValues($raw['menu_items'] ?? []),
                    'action_buttons' => [
                        'phone_pill' => [
                            'number' => $raw['phone_number'] ?? '+966 13 800 0000',
                            'label' => $raw['phone_label'] ?? 'Call Support',
                            'icon' => 'call',
                        ],
                        'quote_pill' => [
                            'title_ar' => $raw['quote_title_ar'] ?? 'طلب تسعيرة',
                            'title_en' => $raw['quote_title_en'] ?? 'Request a Quote',
                            'url' => $raw['quote_url'] ?? '/contact',
                        ],
                        'theme_toggle' => ['enabled' => true, 'default' => 'auto'],
                        'language_switch' => ['locales' => ['ar', 'en'], 'default' => 'ar'],
                    ],
                ];
                break;

            case 'global_footer':
                $result['nav_footer'] = [
                    'company_bio' => [
                        'ar' => $raw['company_bio_ar'] ?? '',
                        'en' => $raw['company_bio_en'] ?? '',
                    ],
                    'accreditation_badges' => self::listValues($raw['badges'] ?? []),
                    'quick_links' => self::listValues($raw['quick_links'] ?? []),
                    'contact_info' => [
                        'phone' => $raw['phone'] ?? '',
                        'email' => $raw['email'] ?? '',
                        'address_ar' => $raw['address_ar'] ?? '',
                        'address_en' => $raw['address_en'] ?? '',
                        'working_hours_ar' => $raw['working_hours_ar'] ?? '',
                        'working_hours_en' => $raw['working_hours_en'] ?? '',
                    ],
                    'legal_bar' => [
                        'copyright_ar' => $raw['copyright_ar'] ?? '',
                        'copyright_en' => $raw['copyright_en'] ?? '',
                        'privacy_url' => $raw['privacy_url'] ?? '/privacy',
                    ],
                ];
                break;

            case 'projects_hero':
                $media = self::resolveUploadPath($raw['image_upload'] ?? null, $raw['media_url'] ?? '/assets/about-robotics.webp');
                $meta = [
                    'tag' => $raw['tag'] ?? 'PROJECTS & ACCREDITATIONS // KSA VISION 2030',
                    'breadcrumb_label_ar' => $raw['breadcrumb_ar'] ?? 'المشاريع والاعتمادات',
                    'breadcrumb_label_en' => $raw['breadcrumb_en'] ?? 'Projects & Accreditations',
                    'metrics' => self::listValues($raw['metrics'] ?? []),
                ];
                $result['sections']['projects_hero'] = self::makeSection('projects_hero', 'projects', $raw, $meta, $media);
                $result['sections']['projects_trust_metrics'] = [
                    'section_key' => 'projects_trust_metrics',
                    'page' => 'projects',
                    'meta' => ['metrics' => self::listValues($raw['metrics'] ?? [])],
                    'is_active' => array_key_exists('is_active', $raw) ? (bool) $raw['is_active'] : true,
                ];
                break;

            case 'projects_landmarks':
                $meta = ['landmarks' => self::listValues($raw['landmarks'] ?? [])];
                $result['sections']['projects_landmarks'] = self::makeSection('projects_landmarks', 'projects', $raw, $meta);
                break;

            case 'global_contact':
                $result['settings'] = [
                    'site_contact_hotline' => $raw['phone'] ?? '',
                    'site_contact_whatsapp' => $raw['whatsapp'] ?? '',
                    'site_contact_email' => $raw['email'] ?? '',
                    'site_contact_sales_email' => $raw['sales_email'] ?? ($raw['email'] ?? ''),
                    'site_contact_label_ar' => $raw['support_label_ar'] ?? '',
                    'site_contact_label_en' => $raw['support_label_en'] ?? '',
                    'site_contact_address_ar' => $raw['address_ar'] ?? '',
                    'site_contact_address_en' => $raw['address_en'] ?? '',
                    'site_contact_hours_ar' => $raw['working_hours_ar'] ?? '',
                    'site_contact_hours_en' => $raw['working_hours_en'] ?? '',
                ];
                break;

            case 'page_section':
                $record = $recordId ? PageSection::find($recordId) : null;
                $page = $raw['page'] ?? $record?->page ?? 'home';
                $sectionKey = $raw['section_key'] ?? $record?->section_key ?? 'custom_section';
                $media = self::resolveUploadPath($raw['image_upload'] ?? null, $raw['media_url'] ?? $record?->media_url);
                $meta = $record?->meta ?? [];

                $fieldMetaMap = [
                    'about_stats' => 'stats',
                    'about_certifications' => 'certifications',
                    'about_pillars' => 'pillars',
                    'about_timeline' => 'timeline',
                    'distributor_hero_metrics' => 'metrics',
                    'distributor_showcase_items' => 'items',
                    'distributor_benefits_list' => 'benefits',
                    'distributor_criteria_list' => 'criteria',
                    'projects_sectors_list' => 'sectors',
                    'projects_landmarks_list' => 'landmarks',
                    'projects_trust_metrics_list' => 'metrics',
                ];
                foreach ($fieldMetaMap as $formKey => $metaKey) {
                    if (isset($raw[$formKey]) && is_array($raw[$formKey])) {
                        $meta[$metaKey] = self::listValues($raw[$formKey]);
                    }
                }
                foreach (['distributor_hero_tag' => 'tag', 'projects_hero_tag' => 'tag', 'distributor_hero_subtag' => 'subtag', 'projects_cta_badge' => 'badge'] as $f => $m) {
                    if (isset($raw[$f])) {
                        $meta[$m] = $raw[$f];
                    }
                }
                if (isset($raw['cta_primary_label_ar']) || isset($raw['projects_cta_primary_label_ar'])) {
                    $meta['cta_primary'] = [
                        'label_ar' => $raw['cta_primary_label_ar'] ?? $raw['projects_cta_primary_label_ar'] ?? '',
                        'label_en' => $raw['cta_primary_label_en'] ?? $raw['projects_cta_primary_label_en'] ?? '',
                        'url' => $raw['cta_primary_url'] ?? $raw['projects_cta_primary_url'] ?? '/contact',
                    ];
                }
                if (isset($raw['cta_secondary_label_ar']) || isset($raw['projects_cta_secondary_label_ar'])) {
                    $meta['cta_secondary'] = [
                        'label_ar' => $raw['cta_secondary_label_ar'] ?? $raw['projects_cta_secondary_label_ar'] ?? '',
                        'label_en' => $raw['cta_secondary_label_en'] ?? $raw['projects_cta_secondary_label_en'] ?? '',
                        'url' => $raw['cta_secondary_url'] ?? $raw['projects_cta_secondary_url'] ?? '/cfm-calculator',
                    ];
                }

                $result['sections'][$sectionKey] = self::makeSection($sectionKey, $page, $raw, $meta, $media);
                break;

            case 'article':
                $record = $recordId ? Article::find($recordId) : null;
                $cover = self::resolveUploadPath($raw['image_upload'] ?? null, $raw['image'] ?? $record?->image ?? '/assets/about-engineering.webp');
                $activeLoc = ($raw['__active_locale'] ?? app()->getLocale()) === 'en' ? 'en' : 'ar';
                $rawTitleStr = is_string($raw['title'] ?? null) ? $raw['title'] : null;
                $rawExcerptStr = is_string($raw['excerpt'] ?? null) ? $raw['excerpt'] : null;
                $rawContentStr = is_string($raw['content'] ?? null) ? $raw['content'] : null;
                $rawReadTimeStr = is_string($raw['read_time'] ?? null) ? $raw['read_time'] : null;

                $result['article'] = [
                    'id' => $record?->id ?? 0,
                    'slug' => $raw['slug'] ?? $record?->slug ?? 'draft-preview',
                    'category' => $raw['category'] ?? $record?->category ?? 'Engineering',
                    'title_ar' => $raw['title_ar'] ?? ($raw['title']['ar'] ?? ($activeLoc === 'ar' && $rawTitleStr !== null ? $rawTitleStr : $record?->getTranslation('title', 'ar', false))) ?? '',
                    'title_en' => $raw['title_en'] ?? ($raw['title']['en'] ?? ($activeLoc === 'en' && $rawTitleStr !== null ? $rawTitleStr : $record?->getTranslation('title', 'en', false))) ?? '',
                    'excerpt_ar' => $raw['excerpt_ar'] ?? ($raw['excerpt']['ar'] ?? ($activeLoc === 'ar' && $rawExcerptStr !== null ? $rawExcerptStr : $record?->getTranslation('excerpt', 'ar', false))) ?? '',
                    'excerpt_en' => $raw['excerpt_en'] ?? ($raw['excerpt']['en'] ?? ($activeLoc === 'en' && $rawExcerptStr !== null ? $rawExcerptStr : $record?->getTranslation('excerpt', 'en', false))) ?? '',
                    'content_ar' => $raw['content_ar'] ?? ($raw['content']['ar'] ?? ($activeLoc === 'ar' && $rawContentStr !== null ? $rawContentStr : $record?->getTranslation('content', 'ar', false))) ?? '',
                    'content_en' => $raw['content_en'] ?? ($raw['content']['en'] ?? ($activeLoc === 'en' && $rawContentStr !== null ? $rawContentStr : $record?->getTranslation('content', 'en', false))) ?? '',
                    'read_time_ar' => $raw['read_time_ar'] ?? ($raw['read_time']['ar'] ?? ($activeLoc === 'ar' && $rawReadTimeStr !== null ? $rawReadTimeStr : $record?->getTranslation('read_time', 'ar', false))) ?? '5 دقائق',
                    'read_time_en' => $raw['read_time_en'] ?? ($raw['read_time']['en'] ?? ($activeLoc === 'en' && $rawReadTimeStr !== null ? $rawReadTimeStr : $record?->getTranslation('read_time', 'en', false))) ?? '5 min read',
                    'image' => $cover,
                    'published_at' => $raw['published_at'] ?? now()->toDateString(),
                    'is_published' => true,
                ];
                break;

            case 'product':
                $record = $recordId ? Product::find($recordId) : null;
                $image = self::resolveUploadPath($raw['image_upload'] ?? null, $raw['image'] ?? $record?->image ?? '/assets/fan-tornado.webp');
                $result['product'] = [
                    'slug' => $raw['slug'] ?? $record?->slug ?? '',
                    'name_ar' => $raw['name_ar'] ?? '',
                    'name_en' => $raw['name_en'] ?? '',
                    'intro_ar' => $raw['intro_ar'] ?? '',
                    'intro_en' => $raw['intro_en'] ?? '',
                    'description_ar' => $raw['description_ar'] ?? '',
                    'description_en' => $raw['description_en'] ?? '',
                    'image' => $image,
                ];
                break;
        }

        return $result;
    }
}
