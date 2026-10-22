<x-filament-panels::page>
    <form wire:submit="save" class="space-y-6">
        {{ $this->form }}

        <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 mt-6 border-t border-gray-200 dark:border-gray-800">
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
</x-filament-panels::page>
