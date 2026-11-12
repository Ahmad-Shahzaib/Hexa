import React from 'react';

export interface CfmPdfModelItem {
  name: string;
  min: number;
  max: number;
  capacityTextAr?: string;
  capacityTextEn?: string;
  noiseAr: string;
  noiseEn: string;
  storeUrl: string;
}

export interface CfmPdfReportViewProps {
  reportId: string;
  currentDate: string;
  isArabic: boolean;
  length: number;
  width: number;
  height: number;
  airChanges: number;
  volumeM3: number;
  volumeCuFt: number;
  displayCFM: number;
  displacementM3H: number;
  primaryModel: CfmPdfModelItem;
  multipleUnitsCount: number;
  suitableProducts: CfmPdfModelItem[];
  forPdfCapture?: boolean;
}

export default function CfmPdfReportView({
  reportId,
  currentDate,
  isArabic,
  length,
  width,
  height,
  airChanges,
  volumeM3,
  volumeCuFt,
  displayCFM,
  displacementM3H,
  primaryModel,
  multipleUnitsCount,
  suitableProducts,
  forPdfCapture = false,
}: CfmPdfReportViewProps) {
  return (
    <div
      id={forPdfCapture ? 'hex-cfm-pdf-capture-sheet' : 'printable-cfm-report'}
      suppressHydrationWarning
      className={forPdfCapture ? undefined : 'hidden'}
      dir={isArabic ? 'rtl' : 'ltr'}
      style={
        forPdfCapture
          ? {
              width: '794px',
              background: '#ffffff',
              color: '#0f172a',
              padding: '28px 32px',
              boxSizing: 'border-box',
              fontFamily: 'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif',
            }
          : undefined
      }
    >
      {/* Report Header */}
      <div
        className="print-keep-together"
        style={{ borderBottom: '2.5px solid #BD1515', paddingBottom: '10px', marginBottom: '12px' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '18pt', fontWeight: '900', color: '#BD1515', letterSpacing: '-0.5px', margin: 0 }}>
              HEX INDUSTRIAL VENTILATION
            </div>
            <p style={{ fontSize: '10pt', color: '#334155', fontWeight: 'bold', margin: '4px 0 0 0' }}>
              {isArabic
                ? 'شهادة حساب وتوصيف سعة تدفق الهواء وفق كود البناء السعودي (SBC 501)'
                : 'Certified Airflow & Mechanical Ventilation Sizing Report (Saudi Building Code SBC 501)'}
            </p>
          </div>
          <div style={{ textAlign: isArabic ? 'left' : 'right', fontSize: '9pt', color: '#64748b', lineHeight: '1.4' }}>
            <div>
              <strong>{isArabic ? 'رقم التقرير:' : 'Ref ID:'}</strong> {reportId}
            </div>
            <div>
              <strong>{isArabic ? 'تاريخ الحساب:' : 'Date:'}</strong> {currentDate}
            </div>
            <div>
              <strong>{isArabic ? 'المعيار المعتمد:' : 'Standard:'}</strong>{' '}
              {isArabic ? 'كود البناء السعودي SBC 501 الميكانيكي' : 'Saudi Building Code SBC 501 Mechanical'}
            </div>
          </div>
        </div>
      </div>

      {/* Highlighted Result Hero Box */}
      <div
        className="print-keep-together"
        style={{
          background: '#f8fafc',
          border: '1.5px solid #cbd5e1',
          borderRadius: '10px',
          padding: '12px 14px',
          marginBottom: '12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <div>
          <span style={{ fontSize: '9.5pt', color: '#475569', fontWeight: 'bold' }}>
            {isArabic ? 'القدرة الهوائية المحسوبة المطلوبة للمساحة:' : 'REQUIRED EXTRACTION CAPACITY:'}
          </span>
          <div style={{ fontSize: '26pt', fontWeight: '900', color: '#BD1515', margin: '2px 0' }}>
            {displayCFM.toLocaleString()} <span style={{ fontSize: '15pt', color: '#0f172a' }}>CFM</span>
          </div>
          <span style={{ fontSize: '9.5pt', color: '#334155' }}>
            {isArabic
              ? `ما يعادل ${displacementM3H.toLocaleString()} متر مكعب في الساعة (m³/h)`
              : `Equivalent to ${displacementM3H.toLocaleString()} m³/h displacement`}
          </span>
        </div>

        <div
          style={{
            textAlign: isArabic ? 'left' : 'right',
            padding: '8px 12px',
            background: '#ffffff',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
          }}
        >
          <div style={{ fontSize: '8.5pt', color: '#64748b' }}>
            {isArabic ? 'الموديل المطابق الموصى به:' : 'MATCHED MODEL:'}
          </div>
          <div style={{ fontSize: '13pt', fontWeight: 'bold', color: '#0f172a' }}>
            {primaryModel.name} {multipleUnitsCount > 1 ? `(${multipleUnitsCount} ${isArabic ? 'وحدات' : 'Units'})` : ''}
          </div>
          <div style={{ fontSize: '9pt', color: '#16a34a', fontWeight: 'bold' }}>
            {isArabic
              ? primaryModel.capacityTextAr || `حتى ${primaryModel.max} CFM`
              : primaryModel.capacityTextEn || `Up to ${primaryModel.max} CFM`}
          </div>
        </div>
      </div>

      {/* Engineering Formula Breakdown Box */}
      <div
        className="print-keep-together"
        style={{
          background: '#f1f5f9',
          border: '1px solid #cbd5e1',
          borderRadius: '8px',
          padding: '8px 12px',
          marginBottom: '12px',
          fontSize: '9pt',
          color: '#1e293b',
        }}
      >
        <div style={{ fontWeight: 'bold', color: '#BD1515', marginBottom: '2px' }}>
          {isArabic ? 'معادلة الحساب الهندسية المعتمدة:' : 'Approved Calculation Formula:'}
        </div>
        <div
          style={{
            fontFamily: 'Consolas, monospace',
            fontSize: '9.5pt',
            direction: 'ltr',
            textAlign: isArabic ? 'right' : 'left',
          }}
        >
          CFM = L × W × H × (ACH / 60) × 35.3147
        </div>
        <div
          style={{
            fontFamily: 'Consolas, monospace',
            fontSize: '9pt',
            color: '#475569',
            marginTop: '2px',
            direction: 'ltr',
            textAlign: isArabic ? 'right' : 'left',
          }}
        >
          = {length}m × {width}m × {height}m × ({airChanges} / 60) × 35.3147 = {displayCFM} CFM
        </div>
      </div>

      {/* Section 1: Dimensions & Input Parameters Table */}
      <h3 style={{ fontSize: '10.5pt', fontWeight: 'bold', margin: '0 0 5px 0', color: '#1e293b' }}>
        {isArabic ? '1. مدخلات المساحة الهندسية والحجم (Room Inputs & Volume)' : '1. Physical Space Sizing & Parameters'}
      </h3>
      <table
        className="print-keep-together"
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          marginBottom: '12px',
          fontSize: '8.8pt',
        }}
      >
        <thead>
          <tr style={{ background: '#f1f5f9', borderBottom: '1.5px solid #cbd5e1' }}>
            <th style={{ padding: '6px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'طول الغرفة (L)' : 'Length (L)'}</th>
            <th style={{ padding: '6px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'عرض الغرفة (W)' : 'Width (W)'}</th>
            <th style={{ padding: '6px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'ارتفاع الغرفة (H)' : 'Height (H)'}</th>
            <th style={{ padding: '6px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'الحجم الكلي (Volume m³)' : 'Volume (m³)'}</th>
            <th style={{ padding: '6px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'الحجم بالقدم المكعب' : 'Volume (ft³)'}</th>
            <th style={{ padding: '6px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'معدل التجديد (ACH)' : 'ACH Rate'}</th>
          </tr>
        </thead>
        <tbody>
          <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
            <td style={{ padding: '6px' }}>{length} m</td>
            <td style={{ padding: '6px' }}>{width} m</td>
            <td style={{ padding: '6px' }}>{height} m</td>
            <td style={{ padding: '6px', fontWeight: 'bold' }}>{volumeM3.toFixed(2)} m³</td>
            <td style={{ padding: '6px' }}>{Math.round(volumeCuFt).toLocaleString()} ft³</td>
            <td style={{ padding: '6px', fontWeight: 'bold', color: '#BD1515' }}>{airChanges} ACH</td>
          </tr>
        </tbody>
      </table>

      {/* Section 2: Code Standard & Matched Model Equipment */}
      <h3 style={{ fontSize: '10.5pt', fontWeight: 'bold', margin: '0 0 5px 0', color: '#1e293b' }}>
        {isArabic ? '2. الموديل الهندسي المطابق ومرجع المتجر الرسمي' : '2. Matched Equipment & Store References'}
      </h3>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          marginBottom: '12px',
          fontSize: '8.8pt',
        }}
      >
        <thead>
          <tr style={{ background: '#f1f5f9', borderBottom: '1.5px solid #cbd5e1' }}>
            <th style={{ padding: '6px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'الموديل' : 'Model'}</th>
            <th style={{ padding: '6px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'نطاق التغطية' : 'Coverage Range'}</th>
            <th style={{ padding: '6px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'المواصفات ومستوى الصوت' : 'Acoustic / Specs'}</th>
            <th style={{ padding: '6px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'الضمان المعتمد' : 'Warranty'}</th>
            <th style={{ padding: '6px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'مرجع المتجر (alhulafa.com)' : 'Store Reference Link'}</th>
          </tr>
        </thead>
        <tbody>
          {suitableProducts.length > 0 ? (
            suitableProducts.map((p, idx) => (
              <tr
                key={idx}
                style={{
                  borderBottom: '1px solid #e2e8f0',
                  background: idx === 0 ? '#f0fdf4' : 'transparent',
                }}
              >
                <td style={{ padding: '6px', fontWeight: 'bold', color: '#BD1515' }}>
                  {p.name} {idx === 0 ? (isArabic ? '★ (الأنسب هندسياً)' : '★ (Recommended Match)') : ''}
                </td>
                <td style={{ padding: '6px' }}>
                  {p.min} - {p.max} CFM
                </td>
                <td style={{ padding: '6px' }}>{isArabic ? p.noiseAr : p.noiseEn}</td>
                <td style={{ padding: '6px' }}>5 {isArabic ? 'سنوات استبدال فوري' : 'Years Showroom'}</td>
                <td style={{ padding: '6px', color: '#2563eb', fontSize: '8pt' }}>{p.storeUrl}</td>
              </tr>
            ))
          ) : (
            <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
              <td style={{ padding: '6px', fontWeight: 'bold', color: '#BD1515' }}>{primaryModel.name}</td>
              <td style={{ padding: '6px' }}>
                {primaryModel.min} - {primaryModel.max} CFM
              </td>
              <td style={{ padding: '6px' }}>{isArabic ? primaryModel.noiseAr : primaryModel.noiseEn}</td>
              <td style={{ padding: '6px' }}>5 {isArabic ? 'سنوات استبدال فوري' : 'Years Showroom'}</td>
              <td style={{ padding: '6px', color: '#2563eb', fontSize: '8pt' }}>{primaryModel.storeUrl}</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Section 3: Official RFQ Statement & Guarantee */}
      <div
        className="print-keep-together"
        style={{
          marginTop: '10px',
          borderTop: '1px solid #cbd5e1',
          paddingTop: '8px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '8.5pt',
          color: '#64748b',
        }}
      >
        <div>
          <div>
            <strong>HEX Engineering Technologies KSA</strong> • Riyadh, Kingdom of Saudi Arabia
          </div>
          <div>Web: https://hexsa.com • Store Reference: https://alhulafa.com</div>
        </div>
        <div style={{ textAlign: isArabic ? 'left' : 'right' }}>
          <div>{isArabic ? 'هذه الشهادة صالحة لطلب عروض الأسعار الرسمية والاعتماد الهندسي' : 'Certified technical submittal for RFQ & engineering submittals'}</div>
          <div>{isArabic ? 'ضمان 5 سنوات استبدال فوري • كود البناء السعودي SBC 501' : '5-Year Direct Showroom Replacement • SBC 501 Compliant'}</div>
        </div>
      </div>
    </div>
  );
}
