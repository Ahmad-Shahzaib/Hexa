<section class="hex-lead-card hex-lead-document-card">
    <h3><x-heroicon-o-paper-clip class="hex-icon" />{{ $isArabic ? 'المستندات المرفقة / BOQ / المواصفات' : 'Attached Documents / BOQ / Specs' }}@if ($documentPath) <span class="hex-lead-count">1</span>@endif</h3>
    @if ($documentPath && $documentUrl)
        <div class="hex-lead-document">
            @if ($isImage)
                <a class="hex-lead-document-preview" href="{{ $documentUrl }}" target="_blank" rel="noopener"><img src="{{ $documentUrl }}" alt="{{ $documentName }}"></a>
            @else
                <span class="hex-lead-document-preview hex-lead-file-icon"><x-heroicon-o-document-text class="hex-icon" /></span>
            @endif
            <div class="hex-lead-document-info"><strong title="{{ $documentName }}">{{ $documentName }}</strong><small>{{ strtoupper($documentExtension ?: 'FILE') }} {{ $isArabic ? 'مرفق' : 'attached' }}</small></div>
            <div class="hex-lead-document-actions">
                <a href="{{ $documentUrl }}" target="_blank" rel="noopener" aria-label="{{ $isArabic ? 'عرض المستند' : 'View document' }}"><x-heroicon-o-eye class="hex-icon" /></a>
                <a href="{{ $documentUrl }}" download="{{ $documentName }}" aria-label="{{ $isArabic ? 'تنزيل المستند' : 'Download document' }}"><x-heroicon-o-arrow-down-tray class="hex-icon" /></a>
            </div>
        </div>
    @else
        <div class="hex-lead-no-document"><x-heroicon-o-document class="hex-icon" /><span>{{ $isArabic ? 'لا يوجد مستند مرفق' : 'No document attached' }}</span></div>
    @endif
</section>
