<?php

namespace App\Filament\Resources\PageSectionResource\Pages;

use App\Filament\Resources\PageSectionResource;
use Filament\Resources\Pages\CreateRecord;

class CreatePageSection extends CreateRecord
{
    protected static string $resource = PageSectionResource::class;

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        $titleAr = filled($data['title_ar'] ?? null) ? $data['title_ar'] : ($data['title_en'] ?? '');
        $titleEn = filled($data['title_en'] ?? null) ? $data['title_en'] : ($data['title_ar'] ?? '');
        $subtitleAr = filled($data['subtitle_ar'] ?? null) ? $data['subtitle_ar'] : ($data['subtitle_en'] ?? '');
        $subtitleEn = filled($data['subtitle_en'] ?? null) ? $data['subtitle_en'] : ($data['subtitle_ar'] ?? '');
        $contentAr = filled($data['content_ar'] ?? null) ? $data['content_ar'] : ($data['content_en'] ?? '');
        $contentEn = filled($data['content_en'] ?? null) ? $data['content_en'] : ($data['content_ar'] ?? '');

        $data['page'] = $data['page'] ?? 'home';
        if (blank($data['section_key'] ?? null)) {
            $pagePrefix = \Illuminate\Support\Str::slug((string) $data['page'], '_');
            $slugPart = \Illuminate\Support\Str::slug((string) ($titleEn ?: $titleAr), '_');
            $data['section_key'] = ($pagePrefix ?: 'section') . '_' . ($slugPart !== '' ? $slugPart : time());
        }
        $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

        $data['title'] = [
            'ar' => $titleAr,
            'en' => $titleEn,
        ];
        $data['subtitle'] = [
            'ar' => $subtitleAr,
            'en' => $subtitleEn,
        ];
        $data['content'] = [
            'ar' => $contentAr,
            'en' => $contentEn,
        ];

        if (!empty($data['image_upload'])) {
            $data['media_url'] = '/storage/' . $data['image_upload'];
        }

        $meta = $data['meta'] ?? [];

        // Save About fields
        if (isset($data['about_stats'])) {
            $meta['stats'] = $data['about_stats'];
        }
        if (isset($data['about_certifications'])) {
            $meta['certifications'] = $data['about_certifications'];
        }
        if (isset($data['about_pillars'])) {
            $meta['pillars'] = $data['about_pillars'];
        }
        if (isset($data['about_timeline'])) {
            $meta['timeline'] = $data['about_timeline'];
        }
        if (isset($data['warranty_badge_title_ar'])) {
            $meta['warranty_badge'] = [
                'title_ar' => $data['warranty_badge_title_ar'],
                'title_en' => $data['warranty_badge_title_en'] ?? '',
                'desc_ar' => $data['warranty_badge_desc_ar'] ?? '',
                'desc_en' => $data['warranty_badge_desc_en'] ?? '',
            ];
        }
        if (isset($data['cta_primary_label_ar'])) {
            $meta['cta_primary'] = [
                'label_ar' => $data['cta_primary_label_ar'],
                'label_en' => $data['cta_primary_label_en'] ?? '',
                'url' => $data['cta_primary_url'] ?? '/contact',
            ];
        }
        if (isset($data['cta_secondary_label_ar'])) {
            $meta['cta_secondary'] = [
                'label_ar' => $data['cta_secondary_label_ar'],
                'label_en' => $data['cta_secondary_label_en'] ?? '',
                'url' => $data['cta_secondary_url'] ?? '/cfm-calculator',
            ];
        }

        // Save Distributor fields
        if (isset($data['distributor_hero_metrics'])) {
            $meta['metrics'] = $data['distributor_hero_metrics'];
        }
        if (isset($data['distributor_hero_tag'])) {
            $meta['tag'] = $data['distributor_hero_tag'];
        }
        if (isset($data['distributor_hero_subtag'])) {
            $meta['subtag'] = $data['distributor_hero_subtag'];
        }
        if (isset($data['distributor_showcase_items'])) {
            $meta['items'] = $data['distributor_showcase_items'];
        }
        if (isset($data['distributor_benefits_list'])) {
            $meta['benefits'] = $data['distributor_benefits_list'];
        }
        if (isset($data['distributor_criteria_list'])) {
            $meta['criteria'] = $data['distributor_criteria_list'];
        }
        if (isset($data['distributor_cr_label_ar'])) {
            $meta['cr_label_ar'] = $data['distributor_cr_label_ar'];
            $meta['cr_label_en'] = $data['distributor_cr_label_en'] ?? '';
            $meta['tax_label_ar'] = $data['distributor_tax_label_ar'] ?? '';
            $meta['tax_label_en'] = $data['distributor_tax_label_en'] ?? '';
            $meta['address_label_ar'] = $data['distributor_address_label_ar'] ?? '';
            $meta['address_label_en'] = $data['distributor_address_label_en'] ?? '';
            $meta['additional_label_ar'] = $data['distributor_additional_label_ar'] ?? '';
            $meta['additional_label_en'] = $data['distributor_additional_label_en'] ?? '';
            $meta['submit_label_ar'] = $data['distributor_submit_label_ar'] ?? '';
            $meta['submit_label_en'] = $data['distributor_submit_label_en'] ?? '';
        }
        if (isset($data['distributor_roadmap_steps'])) {
            $meta['steps'] = $data['distributor_roadmap_steps'];
        }
        if (isset($data['distributor_hotline'])) {
            $meta['hotline'] = $data['distributor_hotline'];
            $meta['hotline_label_ar'] = $data['distributor_hotline_label_ar'] ?? '';
            $meta['hotline_label_en'] = $data['distributor_hotline_label_en'] ?? '';
            $meta['whatsapp'] = $data['distributor_whatsapp'] ?? '';
            $meta['whatsapp_label_ar'] = $data['distributor_whatsapp_label_ar'] ?? '';
            $meta['whatsapp_label_en'] = $data['distributor_whatsapp_label_en'] ?? '';
            $meta['email'] = $data['distributor_email'] ?? '';
            $meta['email_label_ar'] = $data['distributor_email_label_ar'] ?? '';
            $meta['email_label_en'] = $data['distributor_email_label_en'] ?? '';
            if (isset($data['distributor_commitments'])) {
                $meta['commitments'] = $data['distributor_commitments'];
            }
        }
        if (isset($data['distributor_faqs_list'])) {
            $meta['faqs'] = $data['distributor_faqs_list'];
        }

        // Save CFM Calculator fields
        if (isset($data['calculator_hero_tag'])) {
            $meta['tag'] = $data['calculator_hero_tag'];
        }
        if (isset($data['calculator_hero_metrics'])) {
            $meta['metrics'] = $data['calculator_hero_metrics'];
        }
        if (isset($data['calculator_formula_label'])) {
            $meta['formula_label'] = $data['calculator_formula_label'];
        }
        if (isset($data['calculator_compliance_label'])) {
            $meta['compliance_label'] = $data['calculator_compliance_label'];
        }
        if (isset($data['calculator_products'])) {
            $meta['products'] = $data['calculator_products'];
        }
        if (isset($data['calculator_presets'])) {
            $meta['presets'] = $data['calculator_presets'];
        }
        if (isset($data['calculator_ach_options'])) {
            $meta['ach_options'] = $data['calculator_ach_options'];
        }
        if (isset($data['calculator_steps_list'])) {
            $meta['steps'] = $data['calculator_steps_list'];
        }
        if (isset($data['calculator_faqs_list'])) {
            $meta['faqs'] = $data['calculator_faqs_list'];
        }
        if (isset($data['calculator_cta_button_text_ar'])) {
            $meta['button_text_ar'] = $data['calculator_cta_button_text_ar'];
            $meta['button_text_en'] = $data['calculator_cta_button_text_en'] ?? '';
            $meta['button_link'] = $data['calculator_cta_button_link'] ?? '/products';
        }

        // Save Contact fields
        if (isset($data['contact_hero_tag'])) {
            $meta['tag'] = $data['contact_hero_tag'];
        }
        if (isset($data['contact_form_name_ar']) || isset($data['contact_form_name_en'])) {
            $existingInput = $meta['input_fields'] ?? [];
            $meta['input_fields'] = [
                'name' => [
                    'label_ar' => $data['contact_form_name_ar'] ?? ($existingInput['name']['label_ar'] ?? ''),
                    'label_en' => $data['contact_form_name_en'] ?? ($existingInput['name']['label_en'] ?? ''),
                ],
                'phone' => [
                    'label_ar' => $data['contact_form_phone_ar'] ?? ($existingInput['phone']['label_ar'] ?? ''),
                    'label_en' => $data['contact_form_phone_en'] ?? ($existingInput['phone']['label_en'] ?? ''),
                ],
                'email' => [
                    'label_ar' => $data['contact_form_email_ar'] ?? ($existingInput['email']['label_ar'] ?? ''),
                    'label_en' => $data['contact_form_email_en'] ?? ($existingInput['email']['label_en'] ?? ''),
                ],
                'project_type' => [
                    'label_ar' => $existingInput['project_type']['label_ar'] ?? 'نوع المشروع',
                    'label_en' => $existingInput['project_type']['label_en'] ?? 'Project Type',
                    'options' => $data['contact_form_project_options'] ?? ($existingInput['project_type']['options'] ?? []),
                ],
                'message' => [
                    'label_ar' => $data['contact_form_message_ar'] ?? ($existingInput['message']['label_ar'] ?? ''),
                    'label_en' => $data['contact_form_message_en'] ?? ($existingInput['message']['label_en'] ?? ''),
                ],
            ];
        }
        if (isset($data['contact_form_submit_ar']) || isset($data['contact_form_submit_en'])) {
            $meta['submit_button'] = [
                'label_ar' => $data['contact_form_submit_ar'] ?? '',
                'label_en' => $data['contact_form_submit_en'] ?? '',
            ];
        }
        if (isset($data['contact_info_cards_list'])) {
            $meta['cards'] = array_map(function ($c) {
                $item = [
                    'key' => $c['key'] ?? '',
                    'title_ar' => $c['title_ar'] ?? '',
                    'title_en' => $c['title_en'] ?? '',
                    'icon' => $c['icon'] ?? 'call',
                ];
                if (!empty($c['color'])) {
                    $item['color'] = $c['color'];
                }
                if (!empty($c['value'])) {
                    $item['value'] = $c['value'];
                }
                if (!empty($c['value_ar'])) {
                    $item['value_ar'] = $c['value_ar'];
                }
                if (!empty($c['value_en'])) {
                    $item['value_en'] = $c['value_en'];
                }
                if (empty($item['value_ar']) && !empty($item['value'])) {
                    $item['value_ar'] = $item['value'];
                }
                if (empty($item['value_en']) && !empty($item['value'])) {
                    $item['value_en'] = $item['value'];
                }
                return $item;
            }, $data['contact_info_cards_list']);
        }

        // Save Projects fields
        if (isset($data['projects_hero_tag'])) {
            $meta['tag'] = $data['projects_hero_tag'];
        }
        if (isset($data['projects_hero_breadcrumb_ar']) || isset($data['projects_hero_breadcrumb_en'])) {
            $meta['breadcrumb_label_ar'] = $data['projects_hero_breadcrumb_ar'] ?? '';
            $meta['breadcrumb_label_en'] = $data['projects_hero_breadcrumb_en'] ?? '';
        }
        if (isset($data['projects_sectors_list'])) {
            $meta['sectors'] = $data['projects_sectors_list'];
        }
        if (isset($data['projects_landmarks_list'])) {
            $meta['landmarks'] = $data['projects_landmarks_list'];
        }
        if (isset($data['projects_trust_metrics_list'])) {
            $meta['metrics'] = $data['projects_trust_metrics_list'];
        }
        if (isset($data['projects_cta_badge'])) {
            $meta['badge'] = $data['projects_cta_badge'];
        }
        if (isset($data['projects_cta_primary_label_ar']) || isset($data['projects_cta_primary_label_en'])) {
            $meta['cta_primary'] = [
                'label_ar' => $data['projects_cta_primary_label_ar'] ?? '',
                'label_en' => $data['projects_cta_primary_label_en'] ?? '',
                'url' => $data['projects_cta_primary_url'] ?? '/contact',
            ];
        }
        if (isset($data['projects_cta_secondary_label_ar']) || isset($data['projects_cta_secondary_label_en'])) {
            $meta['cta_secondary'] = [
                'label_ar' => $data['projects_cta_secondary_label_ar'] ?? '',
                'label_en' => $data['projects_cta_secondary_label_en'] ?? '',
                'url' => $data['projects_cta_secondary_url'] ?? '/cfm-calculator',
            ];
        }

        $data['meta'] = $meta;

        return $data;
    }
}
