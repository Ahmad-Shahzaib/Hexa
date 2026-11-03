<?php

namespace App\Filament\Resources\DealerApplicationResource\Pages;

use App\Filament\Resources\DealerApplicationResource;
use App\Models\DealerApplication;
use Filament\Actions;
use Filament\Forms;
use Filament\Infolists\Infolist;
use Filament\Infolists\Components\ViewEntry;
use Filament\Notifications\Notification;
use Filament\Resources\Pages\ViewRecord;

class ViewDealerApplication extends ViewRecord
{
    protected static string $resource = DealerApplicationResource::class;

    public function getTitle(): string
    {
        return app()->getLocale() === 'ar' ? 'عرض طلب اعتماد الموزع' : 'View Dealer Application';
    }

    public function getSubheading(): ?string
    {
        return app()->getLocale() === 'ar'
            ? 'مراجعة بيانات المنشأة، الوثائق المرفقة، وحالة الاعتماد التجاري.'
            : 'Review company profile, uploaded certificates, and commercial approval status.';
    }

    protected function getHeaderActions(): array
    {
        $isArabic = app()->getLocale() === 'ar';

        return [
            Actions\Action::make('back')
                ->label($isArabic ? 'رجوع' : 'Back')
                ->icon('heroicon-o-arrow-left')
                ->color('gray')
                ->url(DealerApplicationResource::getUrl('index')),
            Actions\EditAction::make()->label($isArabic ? 'تعديل' : 'Edit'),
            Actions\Action::make('changeStatus')
                ->label($isArabic ? 'تغيير الحالة' : 'Change Status')
                ->icon('heroicon-o-chevron-down')
                ->color('warning')
                ->modalHeading($isArabic ? 'تغيير حالة طلب الموزع' : 'Change distributor application status')
                ->form([
                    Forms\Components\Select::make('status')
                        ->label($isArabic ? 'الحالة' : 'Status')
                        ->options([
                            'new' => $isArabic ? 'طلب جديد قيد الانتظار' : 'New Application',
                            'under_review' => $isArabic ? 'قيد التدقيق والدراسة القانونية' : 'Under Technical & Legal Review',
                            'approved' => $isArabic ? 'معتمد كموزع رسمي لدى HEX' : 'Approved Authorized Distributor',
                            'rejected' => $isArabic ? 'مرفوض / غير مؤهل' : 'Rejected / Not Qualified',
                        ])
                        ->default(fn (DealerApplication $record) => $record->status)
                        ->required(),
                    Forms\Components\Textarea::make('admin_notes')
                        ->label($isArabic ? 'ملاحظات المتابعة والاعتماد' : 'Internal Partnership Notes')
                        ->rows(3),
                ])
                ->fillForm(fn (DealerApplication $record): array => [
                    'status' => $record->status,
                    'admin_notes' => $record->admin_notes,
                ])
                ->action(function (DealerApplication $record, array $data): void {
                    $record->update($data);
                    Notification::make()
                        ->title(app()->getLocale() === 'ar' ? 'تم تحديث حالة طلب الموزع بنجاح' : 'Dealer status updated successfully')
                        ->success()
                        ->send();
                }),
        ];
    }

    public function infolist(Infolist $infolist): Infolist
    {
        return $infolist->schema([
            ViewEntry::make('dealer_detail_layout')
                ->view('filament.infolists.dealer-application-detail')
                ->viewData(fn (DealerApplication $record): array => ['record' => $record])
                ->columnSpanFull(),
        ]);
    }
}
