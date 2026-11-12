<?php

namespace App\Filament\Resources\PageSectionResource\Pages;

use App\Filament\Resources\PageSectionResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditPageSection extends EditRecord
{
    protected static string $resource = PageSectionResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\Action::make('live_preview')
                ->label(fn () => app()->getLocale() === 'ar' ? 'معاينة حية قبل النشر' : 'Preview Live Site')
                ->icon('heroicon-o-eye')
                ->color('info')
                ->alpineClickHandler("\$dispatch('hex-open-preview')"),
            Actions\DeleteAction::make(),
        ];
    }

    public function getFooter(): ?\Illuminate\Contracts\View\View
    {
        return view('filament.components.live-preview-panel', [
            'previewMeta' => \App\Support\CmsPreviewMapper::forComponent($this),
        ]);
    }

    protected function mutateFormDataBeforeFill(array $data): array
    {
        $record = $this->getRecord();

        $data['title_ar'] = $record->getTranslation('title', 'ar', false) ?: '';
        $data['title_en'] = $record->getTranslation('title', 'en', false) ?: '';
        $data['subtitle_ar'] = $record->getTranslation('subtitle', 'ar', false) ?: '';
        $data['subtitle_en'] = $record->getTranslation('subtitle', 'en', false) ?: '';
        $data['content_ar'] = $record->getTranslation('content', 'ar', false) ?: '';
        $data['content_en'] = $record->getTranslation('content', 'en', false) ?: '';

        $meta = $record->meta ?? [];

        // 1. Specific fields for about page sections
        if (!empty($meta['stats'])) {
            $data['about_stats'] = $meta['stats'];
        }
        if (!empty($meta['certifications'])) {
            $data['about_certifications'] = $meta['certifications'];
        }
        if (!empty($meta['pillars'])) {
            $data['about_pillars'] = $meta['pillars'];
        }
        if (!empty($meta['timeline'])) {
            $data['about_timeline'] = $meta['timeline'];
        }
        if (!empty($meta['warranty_badge'])) {
            $data['warranty_badge_title_ar'] = $meta['warranty_badge']['title_ar'] ?? '';
            $data['warranty_badge_title_en'] = $meta['warranty_badge']['title_en'] ?? '';
            $data['warranty_badge_desc_ar'] = $meta['warranty_badge']['desc_ar'] ?? '';
            $data['warranty_badge_desc_en'] = $meta['warranty_badge']['desc_en'] ?? '';
        }
        if (!empty($meta['cta_primary'])) {
            $data['cta_primary_label_ar'] = $meta['cta_primary']['label_ar'] ?? '';
            $data['cta_primary_label_en'] = $meta['cta_primary']['label_en'] ?? '';
            $data['cta_primary_url'] = $meta['cta_primary']['url'] ?? '';
        }
        if (!empty($meta['cta_secondary'])) {
            $data['cta_secondary_label_ar'] = $meta['cta_secondary']['label_ar'] ?? '';
            $data['cta_secondary_label_en'] = $meta['cta_secondary']['label_en'] ?? '';
            $data['cta_secondary_url'] = $meta['cta_secondary']['url'] ?? '';
        }

        // 2. Specific fields for distributor page sections
        if (!empty($meta['metrics'])) {
            $data['distributor_hero_metrics'] = $meta['metrics'];
        }
        if (isset($meta['tag'])) {
            $data['distributor_hero_tag'] = $meta['tag'];
        }
        if (isset($meta['subtag'])) {
            $data['distributor_hero_subtag'] = $meta['subtag'];
        }
        if (!empty($meta['items'])) {
            $data['distributor_showcase_items'] = $meta['items'];
        }
        if (!empty($meta['benefits'])) {
            $data['distributor_benefits_list'] = $meta['benefits'];
        }
        if (!empty($meta['criteria'])) {
            $data['distributor_criteria_list'] = $meta['criteria'];
        }
        if (isset($meta['cr_label_ar']) || isset($meta['cr_label_en'])) {
            $data['distributor_cr_label_ar'] = $meta['cr_label_ar'] ?? '';
            $data['distributor_cr_label_en'] = $meta['cr_label_en'] ?? '';
            $data['distributor_tax_label_ar'] = $meta['tax_label_ar'] ?? '';
            $data['distributor_tax_label_en'] = $meta['tax_label_en'] ?? '';
            $data['distributor_address_label_ar'] = $meta['address_label_ar'] ?? '';
            $data['distributor_address_label_en'] = $meta['address_label_en'] ?? '';
            $data['distributor_additional_label_ar'] = $meta['additional_label_ar'] ?? '';
            $data['distributor_additional_label_en'] = $meta['additional_label_en'] ?? '';
            $data['distributor_submit_label_ar'] = $meta['submit_label_ar'] ?? '';
            $data['distributor_submit_label_en'] = $meta['submit_label_en'] ?? '';
        }
        if (!empty($meta['steps'])) {
            $data['distributor_roadmap_steps'] = $meta['steps'];
        }
        if (isset($meta['hotline']) || isset($meta['whatsapp']) || isset($meta['email'])) {
            $data['distributor_hotline'] = $meta['hotline'] ?? '';
            $data['distributor_hotline_label_ar'] = $meta['hotline_label_ar'] ?? '';
            $data['distributor_hotline_label_en'] = $meta['hotline_label_en'] ?? '';
            $data['distributor_whatsapp'] = $meta['whatsapp'] ?? '';
            $data['distributor_whatsapp_label_ar'] = $meta['whatsapp_label_ar'] ?? '';
            $data['distributor_whatsapp_label_en'] = $meta['whatsapp_label_en'] ?? '';
            $data['distributor_email'] = $meta['email'] ?? '';
            $data['distributor_email_label_ar'] = $meta['email_label_ar'] ?? '';
            $data['distributor_email_label_en'] = $meta['email_label_en'] ?? '';
            $data['distributor_commitments'] = $meta['commitments'] ?? [];
        }
        if (!empty($meta['faqs'])) {
            $data['distributor_faqs_list'] = $meta['faqs'];
        }

        // 3. Specific fields for CFM Calculator page sections
        if (isset($meta['tag'])) {
            $data['calculator_hero_tag'] = $meta['tag'];
        }
        if (!empty($meta['metrics'])) {
            $data['calculator_hero_metrics'] = $meta['metrics'];
        }
        if (isset($meta['formula_label'])) {
            $data['calculator_formula_label'] = $meta['formula_label'];
        }
        if (isset($meta['compliance_label'])) {
            $data['calculator_compliance_label'] = $meta['compliance_label'];
        }
        if (!empty($meta['products'])) {
            $data['calculator_products'] = $meta['products'];
        }
        if (!empty($meta['presets'])) {
            $data['calculator_presets'] = $meta['presets'];
        }
        if (!empty($meta['ach_options'])) {
            $data['calculator_ach_options'] = $meta['ach_options'];
        }
        if (!empty($meta['steps'])) {
            $data['calculator_steps_list'] = $meta['steps'];
        }
        if (!empty($meta['faqs'])) {
            $data['calculator_faqs_list'] = $meta['faqs'];
        }
        if (isset($meta['button_text_ar']) || isset($meta['button_text_en']) || isset($meta['button_link'])) {
            $data['calculator_cta_button_text_ar'] = $meta['button_text_ar'] ?? '';
            $data['calculator_cta_button_text_en'] = $meta['button_text_en'] ?? '';
            $data['calculator_cta_button_link'] = $meta['button_link'] ?? '/products';
        }

        // 4. Specific fields for Contact page sections
        if (isset($meta['tag'])) {
            $data['contact_hero_tag'] = $meta['tag'];
        }
        if (isset($meta['input_fields'])) {
            $input = $meta['input_fields'];
            $data['contact_form_name_ar'] = $input['name']['label_ar'] ?? '';
            $data['contact_form_name_en'] = $input['name']['label_en'] ?? '';
            $data['contact_form_phone_ar'] = $input['phone']['label_ar'] ?? '';
            $data['contact_form_phone_en'] = $input['phone']['label_en'] ?? '';
            $data['contact_form_email_ar'] = $input['email']['label_ar'] ?? '';
            $data['contact_form_email_en'] = $input['email']['label_en'] ?? '';
            $data['contact_form_message_ar'] = $input['message']['label_ar'] ?? '';
            $data['contact_form_message_en'] = $input['message']['label_en'] ?? '';
            $data['contact_form_project_options'] = $input['project_type']['options'] ?? [];
        }
        if (isset($meta['submit_button'])) {
            $data['contact_form_submit_ar'] = $meta['submit_button']['label_ar'] ?? '';
            $data['contact_form_submit_en'] = $meta['submit_button']['label_en'] ?? '';
        }
        if (!empty($meta['cards'])) {
            $data['contact_info_cards_list'] = array_map(function ($c) {
                return [
                    'key' => $c['key'] ?? '',
                    'icon' => $c['icon'] ?? 'call',
                    'color' => $c['color'] ?? 'bg-primary-container/15 text-primary-container',
                    'title_ar' => $c['title_ar'] ?? '',
                    'title_en' => $c['title_en'] ?? '',
                    'value_ar' => $c['value_ar'] ?? ($c['value'] ?? ''),
                    'value_en' => $c['value_en'] ?? ($c['value'] ?? ''),
                    'value' => $c['value'] ?? '',
                ];
            }, $meta['cards']);
        }

        // 5. Specific fields for Projects page sections
        if (isset($meta['tag'])) {
            $data['projects_hero_tag'] = $meta['tag'];
        }
        if (isset($meta['breadcrumb_label_ar']) || isset($meta['breadcrumb_label_en'])) {
            $data['projects_hero_breadcrumb_ar'] = $meta['breadcrumb_label_ar'] ?? '';
            $data['projects_hero_breadcrumb_en'] = $meta['breadcrumb_label_en'] ?? '';
        }
        if (!empty($meta['sectors'])) {
            $data['projects_sectors_list'] = $meta['sectors'];
        }
        if (!empty($meta['landmarks'])) {
            $data['projects_landmarks_list'] = $meta['landmarks'];
        }
        if (!empty($meta['metrics'])) {
            $data['projects_trust_metrics_list'] = $meta['metrics'];
        }
        if (isset($meta['badge'])) {
            $data['projects_cta_badge'] = $meta['badge'];
        }
        if (!empty($meta['cta_primary'])) {
            $data['projects_cta_primary_label_ar'] = $meta['cta_primary']['label_ar'] ?? '';
            $data['projects_cta_primary_label_en'] = $meta['cta_primary']['label_en'] ?? '';
            $data['projects_cta_primary_url'] = $meta['cta_primary']['url'] ?? '/contact';
        }
        if (!empty($meta['cta_secondary'])) {
            $data['projects_cta_secondary_label_ar'] = $meta['cta_secondary']['label_ar'] ?? '';
            $data['projects_cta_secondary_label_en'] = $meta['cta_secondary']['label_en'] ?? '';
            $data['projects_cta_secondary_url'] = $meta['cta_secondary']['url'] ?? '/cfm-calculator';
        }

        return $data;
    }

    protected function mutateFormDataBeforeSave(array $data): array
    {
        $data['title'] = [
            'ar' => $data['title_ar'] ?? '',
            'en' => $data['title_en'] ?? '',
        ];
        $data['subtitle'] = [
            'ar' => $data['subtitle_ar'] ?? '',
            'en' => $data['subtitle_en'] ?? '',
        ];
        $data['content'] = [
            'ar' => $data['content_ar'] ?? '',
            'en' => $data['content_en'] ?? '',
        ];

        // Handle image upload if provided
        if (!empty($data['image_upload'])) {
            $data['media_url'] = '/storage/' . $data['image_upload'];
        }

        $meta = $this->getRecord()->meta ?? [];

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
