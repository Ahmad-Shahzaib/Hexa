<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ArticleResource\Pages;
use App\Models\Article;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Concerns\Translatable;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class ArticleResource extends Resource
{
    use Translatable;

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

    public static function form(Form $form): Form
    {
        $isAr = app()->getLocale() === 'ar';

        return $form
            ->schema([
                Forms\Components\Group::make()
                    ->schema([
                        Forms\Components\Section::make($isAr ? 'محتوى المقال وبياناته' : 'Article Body & Content')
                            ->schema([
                                Forms\Components\TextInput::make('title')
                                    ->label($isAr ? 'عنوان المقال' : 'Headline / Title')
                                    ->required()
                                    ->maxLength(255),

                                Forms\Components\TextInput::make('slug')
                                    ->label($isAr ? 'المعرّف اللطيف (Slug)' : 'URL Slug')
                                    ->required()
                                    ->unique(ignoreRecord: true)
                                    ->maxLength(255),

                                Forms\Components\Textarea::make('excerpt')
                                    ->label($isAr ? 'المقدمة المختصرة' : 'Brief Excerpt / Summary')
                                    ->rows(3)
                                    ->required(),

                                Forms\Components\RichEditor::make('content')
                                    ->label($isAr ? 'المحتوى الهندسي الكامل' : 'Technical Engineering Content')
                                    ->required()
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

                                Forms\Components\TextInput::make('read_time')
                                    ->label($isAr ? 'وقت القراءة التقديري' : 'Estimated Read Time')
                                    ->placeholder($isAr ? 'مثال: 4 دقائق للقراءة' : 'e.g. 4 min read'),

                                Forms\Components\TextInput::make('image')
                                    ->label($isAr ? 'صورة الغلاف' : 'Featured Visual Asset')
                                    ->default('/assets/blog-cfd.webp')
                                    ->helperText($isAr ? 'مسار بصيغة WebP أو رابط' : 'WebP file path or external image URL'),

                                Forms\Components\DateTimePicker::make('published_at')
                                    ->label($isAr ? 'تاريخ النشر' : 'Publication Date')
                                    ->default(now()),

                                Forms\Components\Toggle::make('is_published')
                                    ->label($isAr ? 'منشور مباشرة' : 'Published Live')
                                    ->default(true),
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
                    ->label($isAr ? 'العنوان' : 'Title')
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
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ])
            ->defaultSort('published_at', 'desc');
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListArticles::route('/'),
            'create' => Pages\CreateArticle::route('/create'),
            'edit' => Pages\EditArticle::route('/{record}/edit'),
        ];
    }
}
