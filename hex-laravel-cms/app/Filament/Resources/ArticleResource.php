<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ArticleResource\Pages;
use App\Models\Article;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Model;

class ArticleResource extends Resource
{
    protected static ?string $model = Article::class;

    protected static ?string $navigationIcon = 'heroicon-o-document-text';

    protected static ?int $navigationSort = 1;

    public static function getNavigationGroup(): ?string
    {
        return app()->getLocale() === 'ar' ? 'النشرة الهندسية' : 'Engineering Bulletin';
    }

    public static function getNavigationLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'المقالات والأبحاث' : 'Articles';
    }

    public static function getModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'مقال' : 'Article';
    }

    public static function getPluralModelLabel(): string
    {
        return app()->getLocale() === 'ar' ? 'المقالات والأبحاث' : 'Engineering Bulletin Articles';
    }

    public static function canViewAny(): bool
    {
        return (bool) auth()->user()?->hasAnyPermission([
            'view_articles',
            'create_articles',
            'edit_articles',
            'publish_articles',
            'delete_articles',
        ]);
    }

    public static function canView(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('view_articles');
    }

    public static function canCreate(): bool
    {
        return (bool) auth()->user()?->hasPermission('create_articles');
    }

    public static function canEdit(Model $record): bool
    {
        return (bool) auth()->user()?->hasAnyPermission(['edit_articles', 'publish_articles']);
    }

    public static function canDelete(Model $record): bool
    {
        return (bool) auth()->user()?->hasPermission('delete_articles');
    }

    public static function canDeleteAny(): bool
    {
        return (bool) auth()->user()?->hasPermission('delete_articles');
    }

    public static function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make($isAr ? 'محتوى المقال بالعربية والإنجليزية' : 'Bilingual Article Content (Arabic & English)')
                            ->description($isAr
                                ? 'أدخل عنوان المقال ومحتواه بالعربية والإنجليزية من خلال علامتي التبويب أدناه'
                                : 'Enter article headline, summary, and full technical content in both Arabic and English tabs')
                            ->schema([
                                Forms\Components\Tabs::make('ArticleBilingualContent')
                                    ->tabs([
                                        Forms\Components\Tabs\Tab::make('arabic_content')
                                            ->label($isAr ? 'العربية (Arabic)' : 'Arabic (العربية)')
                                            ->icon('heroicon-m-language')
                                            ->schema([
                                                Forms\Components\TextInput::make('title_ar')
                                                    ->label($isAr ? 'عنوان المقال (بالعربية)' : 'Headline / Title (Arabic)')
                                                    ->placeholder('مثال: دراسة محاكاة تدفق الهواء للمطابخ التجارية')
                                                    ->requiredWithout('title_en')
                                                    ->live(onBlur: true)
                                                    ->afterStateUpdated(function (?string $state, callable $set, callable $get, string $operation): void {
                                                        if ($operation === 'create' && blank($get('slug')) && filled($state)) {
                                                            $slug = \Illuminate\Support\Str::slug($state);
                                                            $set('slug', $slug !== '' ? $slug : 'article-' . time());
                                                        }
                                                    })
                                                    ->maxLength(255),

                                                Forms\Components\TextInput::make('read_time_ar')
                                                    ->label($isAr ? 'وقت القراءة التقديري (بالعربية)' : 'Estimated Read Time (Arabic)')
                                                    ->placeholder('مثال: 4 دقائق للقراءة')
                                                    ->maxLength(100),

                                                Forms\Components\Textarea::make('excerpt_ar')
                                                    ->label($isAr ? 'المقدمة المختصرة (بالعربية)' : 'Brief Excerpt / Summary (Arabic)')
                                                    ->rows(3)
                                                    ->requiredWithout('excerpt_en')
                                                    ->columnSpanFull(),

                                                Forms\Components\RichEditor::make('content_ar')
                                                    ->label($isAr ? 'المحتوى الهندسي الكامل (بالعربية)' : 'Technical Engineering Content (Arabic)')
                                                    ->requiredWithout('content_en')
                                                    ->columnSpanFull(),
                                            ])
                                            ->columns(2),

                                        Forms\Components\Tabs\Tab::make('english_content')
                                            ->label($isAr ? 'الإنجليزية (English)' : 'English')
                                            ->icon('heroicon-m-globe-alt')
                                            ->schema([
                                                Forms\Components\TextInput::make('title_en')
                                                    ->label($isAr ? 'عنوان المقال (بالإنجليزية)' : 'Headline / Title (English)')
                                                    ->placeholder('e.g. CFD Simulation Analysis for Commercial Kitchens')
                                                    ->requiredWithout('title_ar')
                                                    ->live(onBlur: true)
                                                    ->afterStateUpdated(function (?string $state, callable $set, callable $get, string $operation): void {
                                                        if ($operation === 'create' && blank($get('slug')) && filled($state)) {
                                                            $slug = \Illuminate\Support\Str::slug($state);
                                                            $set('slug', $slug !== '' ? $slug : 'article-' . time());
                                                        }
                                                    })
                                                    ->maxLength(255),

                                                Forms\Components\TextInput::make('read_time_en')
                                                    ->label($isAr ? 'وقت القراءة التقديري (بالإنجليزية)' : 'Estimated Read Time (English)')
                                                    ->placeholder('e.g. 4 min read')
                                                    ->maxLength(100),

                                                Forms\Components\Textarea::make('excerpt_en')
                                                    ->label($isAr ? 'المقدمة المختصرة (بالإنجليزية)' : 'Brief Excerpt / Summary (English)')
                                                    ->rows(3)
                                                    ->requiredWithout('excerpt_ar')
                                                    ->columnSpanFull(),

                                                Forms\Components\RichEditor::make('content_en')
                                                    ->label($isAr ? 'المحتوى الهندسي الكامل (بالإنجليزية)' : 'Technical Engineering Content (English)')
                                                    ->requiredWithout('content_ar')
                                                    ->columnSpanFull(),
                                            ])
                                            ->columns(2),
                                    ])
                                    ->columnSpanFull(),

                                Forms\Components\TextInput::make('slug')
                                    ->label($isAr ? 'المعرّف اللطيف (URL Slug)' : 'URL Slug (Shared)')
                                    ->required()
                                    ->unique(ignoreRecord: true)
                                    ->maxLength(255)
                                    ->columnSpanFull(),
                            ]),
                    ])->columnSpan(['lg' => 2]),

                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make($isAr ? 'بيانات النشر والتصنيف' : 'Publishing & Classification')
                            ->schema([
                                Forms\Components\Select::make('category')
                                    ->label($isAr ? 'تصنيف الموضوع' : 'Topic Category')
                                    ->options($isAr ? [
                                        'CFD Simulation' => 'محاكاة تدفق الهواء (CFD Simulation)',
                                        'SBC 501 Guidelines' => 'اشتراطات كود البناء SBC 501',
                                        'Acoustic Attenuation' => 'عزل الصوت والضجيج (Acoustics)',
                                        'Hydraulic Efficiency' => 'كفاءة الأنظمة الهيدروليكية',
                                    ] : [
                                        'CFD Simulation' => 'CFD Simulation & Airflow Analysis',
                                        'SBC 501 Guidelines' => 'SBC 501 Guidelines & Compliance',
                                        'Acoustic Attenuation' => 'Acoustic Attenuation & Noise Damping',
                                        'Hydraulic Efficiency' => 'Hydraulic Water Efficiency',
                                    ])
                                    ->required(),

                                Forms\Components\TextInput::make('image')
                                    ->label($isAr ? 'مسار صورة الغلاف أو الرابط' : 'Cover Image Path / URL')
                                    ->default('/assets/about-engineering.webp')
                                    ->helperText($isAr ? 'مسار بصيغة WebP أو رابط، أو ارفع صورة أدناه' : 'WebP path/URL, or upload an image below'),

                                Forms\Components\FileUpload::make('image_upload')
                                    ->label($isAr ? 'رفع صورة غلاف جديدة' : 'Upload New Cover Image')
                                    ->disk('public')
                                    ->directory('articles')
                                    ->image()
                                    ->maxSize(10240)
                                    ->dehydrated(true),

                                Forms\Components\DateTimePicker::make('published_at')
                                    ->label($isAr ? 'تاريخ النشر' : 'Publication Date')
                                    ->default(now()),

                                Forms\Components\Toggle::make('is_published')
                                    ->label($isAr ? 'منشور مباشرة' : 'Published Live')
                                    ->disabled(fn () => ! auth()->user()?->hasPermission('publish_articles'))
                                    ->default(fn () => (bool) auth()->user()?->hasPermission('publish_articles')),
                            ]),
                    ])->columnSpan(['lg' => 1]),
            ])->columns(3);
    }

    public static function table(Table $table): Table
    {
        $isAr = app()->getLocale() === 'ar';

        return $table
            ->columns([
                Tables\Columns\ImageColumn::make('image')
                    ->label($isAr ? 'الصورة' : 'Visual'),

                Tables\Columns\TextColumn::make('title')
                    ->label($isAr ? 'العنوان (عربي / إنجليزي)' : 'Title (EN / AR)')
                    ->state(function (Article $record) use ($isAr): string {
                        $loc = $isAr ? 'ar' : 'en';
                        return $record->getTranslation('title', $loc, false)
                            ?: $record->getTranslation('title', $isAr ? 'en' : 'ar', false)
                            ?: '';
                    })
                    ->description(function (Article $record) use ($isAr): ?string {
                        $otherLoc = $isAr ? 'en' : 'ar';
                        $other = $record->getTranslation('title', $otherLoc, false);
                        return filled($other) ? (($isAr ? 'EN: ' : 'AR: ') . $other) : null;
                    })
                    ->searchable()
                    ->sortable()
                    ->weight('bold')
                    ->wrap(),

                Tables\Columns\TextColumn::make('category')
                    ->label($isAr ? 'القسم' : 'Category')
                    ->badge()
                    ->color('primary')
                    ->sortable(),

                Tables\Columns\TextColumn::make('read_time')
                    ->label($isAr ? 'مدة القراءة' : 'Read Time'),

                Tables\Columns\IconColumn::make('is_published')
                    ->label($isAr ? 'منشور' : 'Published')
                    ->boolean(),

                Tables\Columns\TextColumn::make('published_at')
                    ->label($isAr ? 'التاريخ' : 'Date')
                    ->dateTime('d M Y')
                    ->sortable(),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('category')
                    ->label($isAr ? 'تصفية حسب الموضوع' : 'Category Filter')
                    ->options([
                        'CFD Simulation' => 'CFD Simulation',
                        'SBC 501 Guidelines' => 'SBC 501 Guidelines',
                        'Acoustic Attenuation' => 'Acoustic Attenuation',
                        'Hydraulic Efficiency' => 'Hydraulic Efficiency',
                    ]),
                Tables\Filters\TernaryFilter::make('is_published')
                    ->label($isAr ? 'المنشورة فقط' : 'Published Only'),
            ])
            ->actions([
                Tables\Actions\ViewAction::make()
                    ->label($isAr ? 'عرض' : 'View')
                    ->mutateRecordDataUsing(fn (array $data, Article $record): array => static::fillBilingualData($record, $data))
                    ->visible(fn (Article $record): bool => static::canView($record)),
                Tables\Actions\EditAction::make()
                    ->visible(fn (Article $record): bool => static::canEdit($record)),
                Tables\Actions\DeleteAction::make()
                    ->visible(fn (Article $record): bool => static::canDelete($record)),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make()
                        ->visible(fn (): bool => static::canDeleteAny()),
                ]),
            ])
            ->recordUrl(fn (Article $record): ?string => (static::hasPage('edit') && static::canEdit($record)) 
                ? static::getUrl('edit', ['record' => $record]) 
                : ((static::hasPage('view') && static::canView($record)) ? static::getUrl('view', ['record' => $record]) : null))
            ->recordAction(fn (Article $record): ?string => static::canEdit($record) 
                ? null 
                : (static::canView($record) ? 'view' : null))
            ->defaultSort('published_at', 'desc');
    }

    public static function fillBilingualData(Article $record, array $data): array
    {
        foreach (['title', 'excerpt', 'content', 'read_time'] as $field) {
            $data[$field . '_ar'] = $record->getTranslation($field, 'ar', false) ?: '';
            $data[$field . '_en'] = $record->getTranslation($field, 'en', false) ?: '';
        }

        return $data;
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListArticles::route('/'),
            'create' => Pages\CreateArticle::route('/create'),
            'edit' => Pages\EditArticle::route('/{record}/edit'),
        ];
    }

    /**
     * Normalize bilingual article tab fields into Spatie JSON translation arrays.
     */
    public static function packBilingualData(array $data): array
    {
        foreach (['title', 'excerpt', 'content', 'read_time'] as $field) {
            $ar = trim((string) ($data[$field . '_ar'] ?? ''));
            $en = trim((string) ($data[$field . '_en'] ?? ''));

            if ($field === 'read_time') {
                $data[$field] = [
                    'ar' => $ar !== '' ? $ar : ($en !== '' ? $en : '4 دقائق للقراءة'),
                    'en' => $en !== '' ? $en : ($ar !== '' ? $ar : '4 min read'),
                ];
            } else {
                $data[$field] = [
                    'ar' => $ar !== '' ? $ar : $en,
                    'en' => $en !== '' ? $en : $ar,
                ];
            }

            unset($data[$field . '_ar'], $data[$field . '_en']);
        }

        if (empty($data['slug'])) {
            $seed = $data['title']['en'] ?? $data['title']['ar'] ?? '';
            $data['slug'] = \Illuminate\Support\Str::slug((string) $seed) ?: 'article-' . time();
        }

        if (!empty($data['image_upload'])) {
            $data['image'] = '/storage/' . ltrim((string) $data['image_upload'], '/');
        }
        unset($data['image_upload']);

        return $data;
    }
}
