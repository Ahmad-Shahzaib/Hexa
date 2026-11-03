<?php

namespace App\Filament\Resources\ConsultationQuoteResource\Pages;

use App\Filament\Resources\ConsultationQuoteResource;
use App\Models\ConsultationQuote;
use Filament\Actions;
use Filament\Forms;
use Filament\Infolists\Infolist;
use Filament\Infolists\Components\ViewEntry;
use Filament\Notifications\Notification;
use Filament\Resources\Pages\ViewRecord;

class ViewConsultationQuote extends ViewRecord
{
    protected static string $resource = ConsultationQuoteResource::class;

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'عرض العميل المحتمل / الاستفسار' : 'View Lead / Inquiry';
    }

    public function getSubheading(): ?string
    {
        return app()->getLocale() === 'ar'
            ? 'تفاصيل الاستفسار ومتطلبات المشروع وملاحظات المبيعات.'
            : 'Complete inquiry details, engineering requirements and sales notes.';
    }

    protected function getHeaderActions(): array
    {
        $isArabic = app()->getLocale() === 'ar';

        return [
            Actions\Action::make('back')
                ->label($isArabic ? 'رجوع' : 'Back')
                ->icon('heroicon-o-arrow-left')
                ->color('gray')
                ->url(ConsultationQuoteResource::getUrl('index')),
            Actions\EditAction::make()->label($isArabic ? 'تعديل' : 'Edit'),
            Actions\Action::make('changeStatus')
                ->label($isArabic ? 'تغيير الحالة' : 'Change Status')
                ->icon('heroicon-o-chevron-down')
                ->color('danger')
                ->modalHeading($isArabic ? 'تغيير حالة الاستفسار' : 'Change inquiry status')
                ->form([
                    Forms\Components\Select::make('status')
                        ->label($isArabic ? 'الحالة' : 'Status')
                        ->options([
                            'new' => $isArabic ? 'عميل محتمل جديد' : 'New Lead',
                            'contacted' => $isArabic ? 'تم التواصل' : 'Contacted / Under Review',
                            'boq_sent' => $isArabic ? 'تم إرسال جدول الكميات' : 'BOQ & Pricing Sent',
                            'closed' => $isArabic ? 'مغلق / فائز' : 'Closed / Won',
                            'cancelled' => $isArabic ? 'ملغي' : 'Cancelled / Unqualified',
                        ])
                        ->default(fn (ConsultationQuote $record) => $record->status)
                        ->required(),
                    Forms\Components\Textarea::make('admin_notes')
                        ->label($isArabic ? 'ملاحظات المتابعة الهندسية' : 'Engineering & Sales Notes')
                        ->rows(3),
                ])
                ->fillForm(fn (ConsultationQuote $record): array => [
                    'status' => $record->status,
                    'admin_notes' => $record->admin_notes,
                ])
                ->action(function (ConsultationQuote $record, array $data): void {
                    $record->update($data);
                    Notification::make()
                        ->title(app()->getLocale() === 'ar' ? 'تم تحديث الحالة بنجاح' : 'Status updated successfully')
                        ->success()
                        ->send();
                }),
        ];
    }

    public function infolist(Infolist $infolist): Infolist
    {
        return $infolist->schema([
            ViewEntry::make('lead_detail_layout')
                ->view('filament.infolists.consultation-quote-detail')
                ->viewData(fn (ConsultationQuote $record): array => ['record' => $record])
                ->columnSpanFull(),
        ]);
    }
}
