<x-filament-panels::page>
    <div
        class="hex-home-page-editor"
        x-data="{
            activeLanguage: 'ar',
            observer: null,
            isDirty: false,
            initialState: '',
            isInitialized: false,
            isSaving: false,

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

            getFormSnapshot() {
                const form = this.$refs.editorForm || document.getElementById('home-language-fields');
                if (!form) return '';

                const parts = [];

                // 1. All standard inputs, textareas, selects
                const controls = form.querySelectorAll('input, textarea, select');
                controls.forEach((el) => {
                    if (el.type === 'submit' || el.type === 'button' || el.type === 'image' || el.type === 'search') return;

                    const id = el.getAttribute('wire:model') || el.name || el.id || '';
                    if (el.type === 'checkbox' || el.type === 'radio') {
                        parts.push(id + '=' + (el.checked ? '1' : '0'));
                    } else if (el.type === 'file') {
                        parts.push(id + '=file:' + (el.files?.length ? el.files[0].name : ''));
                    } else {
                        parts.push(id + '=' + (el.value ?? ''));
                    }
                });

                // 2. Tags badges in TagsInput
                const tags = form.querySelectorAll('.fi-fo-tags-input .fi-badge, .fi-fo-tags-input [data-tag]');
                tags.forEach((tag) => {
                    const text = (tag.innerText || tag.textContent || '').trim();
                    if (text) parts.push('tag:' + text);
                });

                // 3. Repeater items count
                const repeaterItems = form.querySelectorAll('.fi-fo-repeater-item');
                parts.push('repeaters=' + repeaterItems.length);

                return parts.join('||');
            },

            checkDirty() {
                if (!this.isInitialized) return;
                const current = this.getFormSnapshot();
                this.isDirty = (current !== this.initialState);
            },

            resetDirty() {
                this.initialState = this.getFormSnapshot();
                this.isDirty = false;
                this.isSaving = false;
            },

            init() {
                this.applyLanguageVisibility();

                this.observer = new MutationObserver(() => {
                    this.applyLanguageVisibility();
                    if (this.isInitialized) {
                        this.checkDirty();
                    }
                });
                this.observer.observe(this.$el, { childList: true, subtree: true });

                // Capture initial state after DOM settles
                this.$nextTick(() => {
                    setTimeout(() => {
                        this.initialState = this.getFormSnapshot();
                        this.isInitialized = true;
                        this.isDirty = false;
                    }, 200);
                });

                // Livewire hook to detect when save completes
                const registerHook = () => {
                    if (window.Livewire && window.Livewire.hook) {
                        window.Livewire.hook('commit', ({ commit, succeed, fail }) => {
                            const isSaveCall = Array.isArray(commit?.calls) && commit.calls.some(c => c.method === 'save');
                            if (isSaveCall) {
                                this.isSaving = true;
                            }
                            succeed(() => {
                                this.$nextTick(() => {
                                    setTimeout(() => {
                                        if (isSaveCall) {
                                            this.resetDirty();
                                        } else if (this.isInitialized) {
                                            this.checkDirty();
                                        }
                                    }, 60);
                                });
                            });
                            fail(() => {
                                this.isSaving = false;
                            });
                        });
                        return true;
                    }
                    return false;
                };

                if (!registerHook()) {
                    document.addEventListener('livewire:init', registerHook, { once: true });
                }
            },

            destroy() {
                this.observer?.disconnect();
            }
        }"
        x-effect="activeLanguage; applyLanguageVisibility()"
        :data-active-language="activeLanguage"
        x-on:section-saved.window="resetDirty()"
        x-on:form-processing-finished.window="resetDirty()"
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

        <form
            wire:submit="save"
            x-ref="editorForm"
            x-on:input="checkDirty()"
            x-on:change="checkDirty()"
            x-on:keydown="setTimeout(() => checkDirty(), 25)"
            x-on:paste="setTimeout(() => checkDirty(), 25)"
            x-on:submit="if (!isDirty || isSaving) { $event.preventDefault(); return false; }"
            id="home-language-fields"
            role="tabpanel"
            class="hex-home-editor-form space-y-6"
            :aria-labelledby="activeLanguage === 'ar' ? 'home-language-ar-tab' : 'home-language-en-tab'"
        >
            {{ $this->form }}

            <div class="hex-home-editor-savebar flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 mt-6 border-t border-gray-200 dark:border-gray-800">
                <div class="flex flex-wrap items-center gap-2.5 text-sm text-gray-500 dark:text-gray-400">
                    <span
                        x-show="!isDirty"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800 transition-all"
                    >
                        <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                        <span>{{ app()->getLocale() === 'ar' ? 'كافة التعديلات محفوظة' : 'All changes saved' }}</span>
                    </span>

                    <span
                        x-show="isDirty"
                        x-cloak
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-300 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-700 transition-all shadow-sm"
                    >
                        <span class="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                        <span>{{ app()->getLocale() === 'ar' ? 'يوجد تعديلات غير محفوظة' : 'Unsaved changes' }}</span>
                    </span>

                    <span class="hidden md:inline text-xs text-gray-400 dark:text-gray-500">•</span>
                    <span class="text-xs">{{ app()->getLocale() === 'ar' ? 'التغييرات تُحفظ مباشرة في قاعدة البيانات وتنعكس فورياً على الموقع Next.js' : 'Changes are saved directly to the database and reflect immediately on Next.js frontend' }}</span>
                </div>
                <div class="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <x-filament::button
                        type="button"
                        color="info"
                        icon="heroicon-o-eye"
                        x-on:click="$dispatch('hex-open-preview')"
                    >
                        {{ app()->getLocale() === 'ar' ? 'معاينة حية قبل النشر' : 'Preview Live Site' }}
                    </x-filament::button>

                    <x-filament::button
                        type="submit"
                        size="lg"
                        color="primary"
                        icon="heroicon-o-check"
                        x-bind:disabled="!isDirty || isSaving"
                        x-bind:class="{
                            'hex-save-btn--disabled': (!isDirty || isSaving),
                            'hex-save-btn--active': (isDirty && !isSaving)
                        }"
                        class="hex-home-save-btn"
                    >
                        {{ app()->getLocale() === 'ar' ? 'حفظ التعديلات' : 'Save Changes' }}
                    </x-filament::button>
                </div>
            </div>
        </form>

        @include('filament.components.live-preview-panel', [
            'previewMeta' => \App\Support\CmsPreviewMapper::forComponent($this),
        ])
    </div>
</x-filament-panels::page>
