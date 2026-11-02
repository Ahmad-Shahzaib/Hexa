<x-filament-panels::page>
    <div
        class="hex-home-page-editor"
        x-data="{
            activeLanguage: 'ar',
            observer: null,
            applyLanguageVisibility() {
                const root = this.$el;

                root.querySelectorAll('*').forEach((element) => {
                    const modelAttribute = Array.from(element.attributes ?? [])
                        .find((attribute) => attribute.name.startsWith('wire:model'));

                    if (!modelAttribute) return;

                    const fieldName = modelAttribute.value.split('.').pop() ?? '';
                    const language = fieldName.endsWith('_ar') ? 'ar' : (fieldName.endsWith('_en') ? 'en' : null);
                    const fieldWrapper = element.closest('.fi-fo-field-wrp');

                    if (!fieldWrapper || !language) return;

                    fieldWrapper.dataset.homeLanguage = language;
                });
            },
            init() {
                this.applyLanguageVisibility();
                this.observer = new MutationObserver(() => this.applyLanguageVisibility());
                this.observer.observe(this.$el, { childList: true, subtree: true });
            },
            destroy() {
                this.observer?.disconnect();
            }
        }"
        x-effect="activeLanguage; applyLanguageVisibility()"
        :data-active-language="activeLanguage"
    >
        <div class="hex-home-editor-intro">
            <span class="hex-home-editor-intro-icon"><x-filament::icon icon="heroicon-o-pencil-square" class="h-6 w-6" /></span>
            <div class="hex-home-editor-intro-copy">
                <span class="hex-home-editor-eyebrow">{{ app()->getLocale() === 'ar' ? 'محرر محتوى الموقع' : 'WEBSITE CONTENT EDITOR' }}</span>
                <p>{{ app()->getLocale() === 'ar' ? 'حدّث النصوص والصور والروابط لهذا القسم. اختر اللغة ثم احفظ لمعاينة التغييرات على الموقع.' : 'Update this section’s text, images and links. Choose a language, then save to publish your changes to the site.' }}</p>
            </div>
            <span class="hex-home-editor-language-status">
                <i></i>
                <span x-text="activeLanguage === 'ar' ? '{{ app()->getLocale() === 'ar' ? 'تحرير العربية' : 'Editing Arabic' }}' : 'Editing English'"></span>
            </span>
        </div>

        <div class="hex-home-language-panel">
            <div class="hex-home-language-copy">
                <strong>{{ app()->getLocale() === 'ar' ? 'لغة المحتوى' : 'Content language' }}</strong>
                <span>{{ app()->getLocale() === 'ar' ? 'يحتوي كل تبويب على حقول مستقلة للغته.' : 'Each language has its own fields. Shared settings stay visible in both tabs.' }}</span>
            </div>
            <div class="hex-home-language-tabs" role="tablist" aria-label="{{ app()->getLocale() === 'ar' ? 'لغة المحتوى' : 'Content language' }}">
                <button
                    type="button"
                    role="tab"
                    id="home-language-ar-tab"
                    aria-controls="home-language-fields"
                    x-on:click="activeLanguage = 'ar'"
                    :aria-selected="activeLanguage === 'ar'"
                    :tabindex="activeLanguage === 'ar' ? 0 : -1"
                    :class="activeLanguage === 'ar' ? 'is-active' : ''"
                >
                    <x-filament::icon icon="heroicon-o-language" class="h-5 w-5" />
                    <span>{{ app()->getLocale() === 'ar' ? 'اللغة العربية' : 'Arabic' }}</span>
                </button>
                <button
                    type="button"
                    role="tab"
                    id="home-language-en-tab"
                    aria-controls="home-language-fields"
                    x-on:click="activeLanguage = 'en'"
                    :aria-selected="activeLanguage === 'en'"
                    :tabindex="activeLanguage === 'en' ? 0 : -1"
                    :class="activeLanguage === 'en' ? 'is-active' : ''"
                >
                    <x-filament::icon icon="heroicon-o-globe-alt" class="h-5 w-5" />
                    <span>English</span>
                </button>
            </div>
        </div>

        <form wire:submit="save" id="home-language-fields" role="tabpanel" class="hex-home-editor-form space-y-6" :aria-labelledby="activeLanguage === 'ar' ? 'home-language-ar-tab' : 'home-language-en-tab'">
            {{ $this->form }}

            <div class="hex-home-editor-savebar flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 mt-6 border-t border-gray-200 dark:border-gray-800">
                <div class="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <x-filament::icon icon="heroicon-o-sparkles" class="w-5 h-5 text-secondary" />
                    <span>{{ app()->getLocale() === 'ar' ? 'التغييرات تُحفظ مباشرة في قاعدة البيانات وتنعكس فورياً على الموقع Next.js' : 'Changes are saved directly to the database and reflect immediately on Next.js frontend' }}</span>
                </div>
                <div class="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <x-filament::button
                        type="button"
                        color="gray"
                        tag="a"
                        href="http://localhost:3000"
                        target="_blank"
                        icon="heroicon-o-arrow-top-right-on-square"
                    >
                        {{ app()->getLocale() === 'ar' ? 'معاينة الموقع' : 'Preview Live Site' }}
                    </x-filament::button>

                    <x-filament::button type="submit" size="lg" color="primary" icon="heroicon-o-check">
                        {{ app()->getLocale() === 'ar' ? 'حفظ التعديلات' : 'Save Changes' }}
                    </x-filament::button>
                </div>
            </div>
        </form>
    </div>
</x-filament-panels::page>
