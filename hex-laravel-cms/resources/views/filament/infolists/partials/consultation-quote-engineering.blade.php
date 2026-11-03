<section class="hex-lead-card hex-lead-engineering">
    <h3><x-heroicon-o-chart-bar class="hex-icon" />{{ $isArabic ? 'القياس الهندسي وتوصية المعدات' : 'Engineering Sizing & Equipment Recommendation' }}</h3>
    <div class="hex-lead-sizing">
        <div class="hex-lead-size-item">
            <span class="hex-lead-size-icon"><x-heroicon-o-beaker class="hex-icon" /></span>
            <div>
                <small>{{ $isArabic ? 'سعة CFM المحسوبة' : 'Calculated CFM Capacity' }}</small>
                @if ($record->calculated_cfm !== null && $record->calculated_cfm !== '')
                    <strong>{{ number_format((int) $record->calculated_cfm) }}</strong>
                @else
                    <strong class="hex-lead-empty-value">{{ $isArabic ? 'لم يتم الحساب' : 'Not calculated' }}</strong>
                    <span class="hex-lead-empty-help">{{ $isArabic ? 'لم تُرسل بيانات CFM مع هذا الاستفسار' : 'No CFM data was included with this inquiry.' }}</span>
                @endif
            </div>
            @if ($record->calculated_cfm !== null && $record->calculated_cfm !== '')
                <em>CFM</em>
            @endif
        </div>
        <div class="hex-lead-size-item">
            <span class="hex-lead-size-icon"><x-heroicon-o-square-3-stack-3d class="hex-icon" /></span>
            <div>
                <small>{{ $isArabic ? 'طراز المعدات المطابق' : 'Matched Equipment Model' }}</small>
                @if (filled($record->suggested_model))
                    <strong>{{ $record->suggested_model }}</strong>
                @else
                    <strong class="hex-lead-empty-value">{{ $isArabic ? 'لا توجد توصية بعد' : 'No recommendation yet' }}</strong>
                    <span class="hex-lead-empty-help">{{ $isArabic ? 'لم يتم تحديد طراز معدات لهذا الاستفسار' : 'An equipment model has not been matched to this inquiry.' }}</span>
                @endif
            </div>
        </div>
    </div>
</section>
