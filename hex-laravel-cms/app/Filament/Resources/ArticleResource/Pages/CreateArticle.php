<?php

namespace App\Filament\Resources\ArticleResource\Pages;

use App\Filament\Resources\ArticleResource;
use Filament\Actions;
use Filament\Resources\Pages\CreateRecord;

class CreateArticle extends CreateRecord
{
    protected static string $resource = ArticleResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Actions\Action::make('live_preview')
                ->label(fn () => app()->getLocale() === 'ar' ? 'معاينة المقال قبل الإنشاء' : 'Preview Draft Article')
                ->icon('heroicon-o-eye')
                ->color('info')
                ->alpineClickHandler("\$dispatch('hex-open-preview')"),
        ];
    }

    public function getFooter(): ?\Illuminate\Contracts\View\View
    {
        return view('filament.components.live-preview-panel', [
            'previewMeta' => \App\Support\CmsPreviewMapper::forComponent($this),
        ]);
    }

    protected function mutateFormDataBeforeCreate(array $data): array
    {
        return ArticleResource::packBilingualData($data);
    }
}
