<div class="hex-resource-overview">
    <section class="hex-resource-hero">
        <img class="hex-resource-hero-image" src="{{ asset('assets/fan-tornado.webp') }}" alt="" aria-hidden="true" />
        <div class="hex-resource-hero-content">
            <span class="hex-resource-hero-icon">
                <x-filament::icon :icon="$heroIcon" class="h-9 w-9" />
            </span>
            <div>
                <h2>{{ $title }}</h2>
                <p>{{ $description }}</p>
            </div>
        </div>
    </section>

    <div class="hex-resource-metrics">
        @foreach ($cards as $card)
            <article class="hex-resource-metric hex-resource-metric-{{ $card['tone'] }}">
                <span class="hex-resource-metric-icon">
                    <x-filament::icon :icon="$card['icon']" class="h-8 w-8" />
                </span>
                <div class="hex-resource-metric-copy">
                    <span class="hex-resource-metric-label">{{ $card['label'] }}</span>
                    <strong wire:loading.class="hex-metric-loading-skeleton" wire:target="activeTab">{{ $card['value'] }}</strong>
                    <span class="hex-resource-metric-caption">{{ $card['caption'] }}</span>
                </div>
                <svg class="hex-resource-metric-wave" viewBox="0 0 320 42" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 31 C42 24 55 31 92 27 S151 19 190 24 S248 31 278 17 S304 8 320 16 L320 42 L0 42 Z" class="hex-resource-metric-wave-fill" />
                    <path d="M0 31 C42 24 55 31 92 27 S151 19 190 24 S248 31 278 17 S304 8 320 16" class="hex-resource-metric-wave-line" />
                </svg>
            </article>
        @endforeach
    </div>
</div>
