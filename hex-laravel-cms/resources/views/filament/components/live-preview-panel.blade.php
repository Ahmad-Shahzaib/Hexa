@php
    $meta = $previewMeta ?? [];
    $frontendUrl = $meta['frontend_url'] ?? rtrim((string) config('frontend.url', 'http://localhost:3000'), '/');
    $path = $meta['path'] ?? '/';
    $isArUi = app()->getLocale() === 'ar';
    $transformUrl = route('cms.preview.transform');
@endphp

<div
    x-data="{
        isOpen: false,
        viewport: 'desktop',
        previewLang: '{{ $isArUi ? 'ar' : 'en' }}',
        isLoading: false,
        isSyncing: false,
        lastSyncedAt: '',
        latestPayload: null,
        syncError: '',
        debounceTimer: null,
        frontendOrigin: '{{ $frontendUrl }}',
        basePath: '{{ $path }}',
        sourceKey: '{{ $meta['source_key'] ?? 'page_section' }}',
        recordId: {{ isset($meta['record_id']) && $meta['record_id'] !== null ? (int) $meta['record_id'] : 'null' }},
        transformUrl: '{{ $transformUrl }}',
        iframeUrl: '',

        buildPreviewUrl(bustCache = false) {
            const hashIdx = this.basePath.indexOf('#');
            const cleanPath = hashIdx >= 0 ? this.basePath.slice(0, hashIdx) : this.basePath;
            const hashPart = hashIdx >= 0 ? this.basePath.slice(hashIdx) : '';
            const sep = cleanPath.includes('?') ? '&' : '?';
            const ts = bustCache ? '&_ts=' + Date.now() : '';
            return this.frontendOrigin + cleanPath + sep + 'cms_preview=1&lang=' + this.previewLang + ts + hashPart;
        },

        getLivewireInstance() {
            const root = this.$el.closest('[wire\\:id]');
            if (!root || !window.Livewire) return null;
            return window.Livewire.find(root.getAttribute('wire:id'));
        },

        detectEditorLanguage() {
            const homeEditor = document.querySelector('.hex-home-page-editor');
            if (homeEditor && homeEditor.dataset && homeEditor.dataset.activeLanguage) {
                return homeEditor.dataset.activeLanguage;
            }
            const lw = this.getLivewireInstance();
            if (lw && typeof lw.get === 'function') {
                try {
                    const loc = lw.get('activeLocale');
                    if (loc === 'ar' || loc === 'en') return loc;
                } catch (e) {}
            }
            return '{{ $isArUi ? 'ar' : 'en' }}';
        },

        async openPreview() {
            this.previewLang = this.detectEditorLanguage();
            this.isOpen = true;
            this.isLoading = true;
            this.syncError = '';
            const nextUrl = this.buildPreviewUrl(true);
            this.iframeUrl = nextUrl;
            await this.pushDraft();
        },

        closePreview() {
            this.isOpen = false;
        },

        switchLanguage(lang) {
            this.previewLang = lang;
            this.postToIframe();
            this.pushDraft();
        },

        reloadFrame() {
            this.isLoading = true;
            this.iframeUrl = this.buildPreviewUrl(true);
            setTimeout(() => this.pushDraft(), 350);
        },

        postToIframe() {
            const frame = this.$refs.previewIframe;
            if (!frame || !frame.contentWindow) return;
            try {
                frame.contentWindow.postMessage({
                    type: 'HEX_CMS_PREVIEW_DRAFT',
                    lang: this.previewLang,
                    payload: this.latestPayload,
                    source_key: this.sourceKey,
                    timestamp: Date.now(),
                }, '*');
            } catch (err) {
                console.warn('HEX Preview postMessage warning:', err);
            }
        },

        async pushDraft() {
            const lw = this.getLivewireInstance();
            if (!lw || typeof lw.get !== 'function') return;

            this.isSyncing = true;
            this.syncError = '';
            try {
                let rawData = {};
                try {
                    rawData = JSON.parse(JSON.stringify(lw.get('data') || {}));
                } catch (cloneErr) {
                    rawData = lw.get('data') || {};
                }
                rawData.__active_locale = this.previewLang;

                const csrf = document.querySelector('meta[name=csrf-token]')?.getAttribute('content') || '';
                const res = await fetch(this.transformUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-CSRF-TOKEN': csrf,
                    },
                    credentials: 'same-origin',
                    body: JSON.stringify({
                        source_key: this.sourceKey,
                        record_id: this.recordId,
                        data: rawData,
                    }),
                });

                if (!res.ok) {
                    throw new Error('HTTP ' + res.status);
                }
                const json = await res.json();
                if (json?.success && json.payload) {
                    this.latestPayload = json.payload;
                    this.lastSyncedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                    this.postToIframe();
                }
            } catch (e) {
                this.syncError = '{{ $isArUi ? 'تعذر مزامنة المسودة غير المحفوظة، يتم عرض النسخة المنشورة.' : 'Could not sync unsaved draft; showing saved preview.' }}';
            } finally {
                this.isSyncing = false;
            }
        },

        init() {
            window.addEventListener('message', (event) => {
                if (event?.data?.type === 'HEX_PREVIEW_READY') {
                    this.isLoading = false;
                    if (this.latestPayload) {
                        this.postToIframe();
                    } else if (this.isOpen) {
                        this.pushDraft();
                    }
                }
            });

            window.addEventListener('hex-open-preview', () => {
                this.openPreview();
            });
        }
    }"
    x-on:keydown.escape.window="if (isOpen) closePreview()"
>
    <!-- Full-screen In-Editor Live Preview Overlay -->
    <template x-teleport="body">
        <div
            x-show="isOpen"
            x-cloak
            style="position: fixed; inset: 0; z-index: 99999; background: rgba(15, 23, 42, 0.82); backdrop-filter: blur(6px); display: flex; flex-direction: column;"
            dir="{{ $isArUi ? 'rtl' : 'ltr' }}"
        >
            <!-- Top Preview Control Bar -->
            <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 20px; background: #0f172a; border-bottom: 1px solid rgba(148, 163, 184, 0.25); color: #f8fafc;">
                <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
                    <span style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; background: rgba(245, 158, 11, 0.16); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.35); font-size: 12px; font-weight: 700;">
                        <span style="width: 8px; height: 8px; border-radius: 999px; background: #fbbf24;"></span>
                        {{ $isArUi ? 'معاينة حية للمسودة (قبل النشر)' : 'Live Editor Draft Preview (Pre-Publish)' }}
                    </span>

                    <span style="font-size: 12px; color: #94a3b8; font-family: monospace;" x-text="frontendOrigin + basePath"></span>

                    <span x-show="lastSyncedAt" style="font-size: 11px; color: #34d399; font-weight: 600;">
                        {{ $isArUi ? 'تمت المزامنة:' : 'Synced:' }} <span x-text="lastSyncedAt"></span>
                    </span>
                    <span x-show="syncError" style="font-size: 11px; color: #fca5a5;" x-text="syncError"></span>
                </div>

                <!-- Controls: Viewport, Language, Sync, Open Tab, Close -->
                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                    <!-- Device Switcher -->
                    <div style="display: inline-flex; background: #1e293b; padding: 3px; border-radius: 8px; border: 1px solid #334155;">
                        <button type="button" x-on:click="viewport = 'desktop'"
                            :style="viewport === 'desktop' ? 'background:#e51924;color:#fff;' : 'color:#cbd5e1;'"
                            style="padding: 5px 10px; border-radius: 6px; font-size: 12px; font-weight: 600; border: none; cursor: pointer;">
                            {{ $isArUi ? 'كمبيوتر' : 'Desktop' }}
                        </button>
                        <button type="button" x-on:click="viewport = 'tablet'"
                            :style="viewport === 'tablet' ? 'background:#e51924;color:#fff;' : 'color:#cbd5e1;'"
                            style="padding: 5px 10px; border-radius: 6px; font-size: 12px; font-weight: 600; border: none; cursor: pointer;">
                            {{ $isArUi ? 'تابلت' : 'Tablet' }}
                        </button>
                        <button type="button" x-on:click="viewport = 'mobile'"
                            :style="viewport === 'mobile' ? 'background:#e51924;color:#fff;' : 'color:#cbd5e1;'"
                            style="padding: 5px 10px; border-radius: 6px; font-size: 12px; font-weight: 600; border: none; cursor: pointer;">
                            {{ $isArUi ? 'جوال' : 'Mobile' }}
                        </button>
                    </div>

                    <!-- Preview Language Switcher -->
                    <div style="display: inline-flex; background: #1e293b; padding: 3px; border-radius: 8px; border: 1px solid #334155;">
                        <button type="button" x-on:click="switchLanguage('ar')"
                            :style="previewLang === 'ar' ? 'background:#2563eb;color:#fff;' : 'color:#cbd5e1;'"
                            style="padding: 5px 10px; border-radius: 6px; font-size: 12px; font-weight: 700; border: none; cursor: pointer;">
                            العربية
                        </button>
                        <button type="button" x-on:click="switchLanguage('en')"
                            :style="previewLang === 'en' ? 'background:#2563eb;color:#fff;' : 'color:#cbd5e1;'"
                            style="padding: 5px 10px; border-radius: 6px; font-size: 12px; font-weight: 700; border: none; cursor: pointer;">
                            English
                        </button>
                    </div>

                    <button type="button" x-on:click="pushDraft()"
                        style="padding: 6px 12px; border-radius: 8px; background: #1e293b; color: #f8fafc; border: 1px solid #475569; font-size: 12px; font-weight: 600; cursor: pointer;">
                        <span x-text="isSyncing ? '{{ $isArUi ? 'جاري التحديث...' : 'Syncing...' }}' : '{{ $isArUi ? 'تحديث المسودة' : 'Sync Draft' }}'"></span>
                    </button>

                    <button type="button" x-on:click="reloadFrame()"
                        style="padding: 6px 12px; border-radius: 8px; background: #1e293b; color: #f8fafc; border: 1px solid #475569; font-size: 12px; font-weight: 600; cursor: pointer;">
                        {{ $isArUi ? 'إعادة تحميل' : 'Reload' }}
                    </button>

                    <a :href="frontendOrigin + basePath" target="_blank" rel="noopener noreferrer"
                        style="padding: 6px 12px; border-radius: 8px; background: #0f766e; color: #ffffff; font-size: 12px; font-weight: 600; text-decoration: none;">
                        {{ $isArUi ? 'فتح الموقع في تبويب جديد ↗' : 'Open Live Tab ↗' }}
                    </a>

                    <button type="button" x-on:click="closePreview()"
                        style="padding: 6px 14px; border-radius: 8px; background: #dc2626; color: #ffffff; border: none; font-size: 12px; font-weight: 700; cursor: pointer;">
                        {{ $isArUi ? 'إغلاق المعاينة ✕' : 'Close Preview ✕' }}
                    </button>
                </div>
            </div>

            <!-- Responsive Preview Frame Area -->
            <div style="flex: 1; display: flex; justify-content: center; align-items: stretch; padding: 14px; overflow: auto; background: #1e293b; position: relative;">
                <div
                    x-show="isLoading"
                    style="position: absolute; top: 28px; left: 50%; transform: translateX(-50%); z-index: 5; background: rgba(15, 23, 42, 0.9); color: #f8fafc; padding: 8px 16px; border-radius: 999px; font-size: 12px; font-weight: 600; border: 1px solid #334155;"
                >
                    {{ $isArUi ? 'جاري تحميل المعاينة المباشرة للموقع...' : 'Loading live site preview...' }}
                </div>

                <div
                    :style="viewport === 'desktop'
                        ? 'width: 100%; height: 100%;'
                        : (viewport === 'tablet'
                            ? 'width: 820px; max-width: 100%; height: 100%; border: 8px solid #0f172a; border-radius: 18px;'
                            : 'width: 400px; max-width: 100%; height: 100%; border: 10px solid #0f172a; border-radius: 26px;')"
                    style="background: #ffffff; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6); transition: width 0.25s ease;"
                >
                    <iframe
                        x-ref="previewIframe"
                        :src="iframeUrl"
                        x-on:load="isLoading = false; postToIframe()"
                        style="width: 100%; height: 100%; border: 0; display: block; background: #ffffff;"
                        title="HEX Live Editor Preview"
                    ></iframe>
                </div>
            </div>
        </div>
    </template>
</div>
