<?php

namespace App\Filament\Resources\ArticleResource\Pages;

use App\Filament\Resources\ArticleResource;
use Filament\Actions;
use Filament\Resources\Pages\EditRecord;

class EditArticle extends EditRecord
{
    protected static string $resource = ArticleResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\Action::make('live_preview')
                ->label(fn () => app()->getLocale() === 'ar' ? 'معاينة المقال قبل النشر' : 'Preview Article Live')
                ->icon('heroicon-o-eye')
                ->color('info')
                ->alpineClickHandler("\$dispatch('hex-open-preview')"),
            Actions\DeleteAction::make()
                ->visible(fn (): bool => static::getResource()::canDelete($this->getRecord())),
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
        return ArticleResource::fillBilingualData($this->getRecord(), $data);
    }

    protected function mutateFormDataBeforeSave(array $data): array
    {
        return ArticleResource::packBilingualData($data);
    }
}
