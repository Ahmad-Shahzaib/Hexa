import React from 'react';
import { createRoot } from 'react-dom/client';
import type { CfmPdfModelItem, CfmPdfReportViewProps } from '@/components/CfmPdfReportView';
import { CustomerPdfExport } from '@/lib/customerAuth';

export const DEFAULT_CFM_REPORT_MODELS: CfmPdfModelItem[] = [
  {
    name: 'AHS90',
    min: 0,
    max: 100,
    capacityTextAr: 'قدرة سحب حتى 100 CFM',
    capacityTextEn: 'Extraction capacity up to 100 CFM',
    noiseAr: 'مستوى صوت منخفض فائق الهدوء',
    noiseEn: 'Ultra-silent quiet operation',
    storeUrl: 'https://alhulafa.com/ar/qQVXDmV',
  },
  {
    name: 'AHS120',
    min: 101,
    max: 140,
    capacityTextAr: 'قدرة سحب من 101 إلى 140 CFM',
    capacityTextEn: 'Extraction capacity 101 - 140 CFM',
    noiseAr: 'عزل صوتي متطور • الأكثر طلباً',
    noiseEn: 'Acoustic attenuation • Best seller',
    storeUrl: 'https://alhulafa.com/ar/qQVXDmV',
  },
  {
    name: 'AHS160',
    min: 141,
    max: 200,
    capacityTextAr: 'قدرة سحب من 141 إلى 200 CFM',
    capacityTextEn: 'Extraction capacity 141 - 200 CFM',
    noiseAr: 'سحب مستمر مع كتم صوتي متقدم',
    noiseEn: 'Continuous flow with acoustic damping',
    storeUrl: 'https://alhulafa.com/ar/qQVXDmV',
  },
  {
    name: 'AHS242',
    min: 201,
    max: 300,
    capacityTextAr: 'قدرة سحب من 201 إلى 300 CFM',
    capacityTextEn: 'Extraction capacity 201 - 300 CFM',
    noiseAr: 'ثنائية السرعة • ضغط استاتيكي عالي للمجاري الطويلة',
    noiseEn: 'Dual speed • High static pressure for long duct runs',
    storeUrl: 'https://alhulafa.com/ar/qQVXDmV',
  },
  {
    name: 'AHS360',
    min: 301,
    max: 700,
    capacityTextAr: 'قدرة سحب فائقة من 301 إلى 700 CFM',
    capacityTextEn: 'High-volume airflow 301 - 700 CFM',
    noiseAr: 'أقصى تدفق هوائي للأسقف المستعارة مع محرك نحاسي متين',
    noiseEn: 'Max airflow for suspended ceilings with pure copper motor',
    storeUrl: 'https://alhulafa.com/ar/qQVXDmV',
  },
  {
    name: 'HEX TORNADO 1300',
    min: 701,
    max: 1500,
    capacityTextAr: 'قدرة سحب خارقة من 701 إلى 1,500 CFM',
    capacityTextEn: 'Extreme high-velocity 701 - 1,500 CFM',
    noiseAr: 'طرد رأسي صناعي للأسطح مقاوم للشحوم والحرارة العالية',
    noiseEn: 'Commercial rooftop vertical discharge, grease and heat rated',
    storeUrl: 'https://alhulafa.com/ar/OyqbmGw',
  },
];

export async function generateCfmPdfBlob(
  props: Omit<CfmPdfReportViewProps, 'forPdfCapture'>
): Promise<Blob> {
  if (typeof window === 'undefined') {
    throw new Error('PDF generation is only available in browser contexts');
  }

  // Heavy libraries are loaded only when a PDF is actually generated (keeps them out of the page's first load).
  const [{ toJpeg }, { jsPDF }, { default: CfmPdfReportView }] = await Promise.all([
    import('html-to-image'),
    import('jspdf'),
    import('@/components/CfmPdfReportView'),
  ]);

  const host = document.createElement('div');
  host.style.position = 'fixed';
  host.style.left = '-100000px';
  host.style.top = '0';
  host.style.width = '794px';
  host.style.background = '#ffffff';
  host.style.zIndex = '-1';
  host.style.pointerEvents = 'none';
  document.body.appendChild(host);

  const root = createRoot(host);

  try {
    root.render(React.createElement(CfmPdfReportView, { ...props, forPdfCapture: true }));

    if (document.fonts?.ready) {
      await document.fonts.ready.catch(() => undefined);
    }
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(resolve, 60)))
    );

    const target = host.firstElementChild as HTMLElement | null;
    if (!target) {
      throw new Error('Failed to render PDF sheet');
    }

    const dataUrl = await toJpeg(target, {
      quality: 0.96,
      pixelRatio: 2,
      backgroundColor: '#ffffff',
      skipFonts: true,
    });

    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Failed to load rendered PDF image'));
      image.src = dataUrl;
    });

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = 210;
    const pageHeight = 297;
    const margin = 8;
    const contentWidth = pageWidth - margin * 2;
    const contentHeight = (img.height * contentWidth) / img.width;
    const printableHeight = pageHeight - margin * 2;

    if (contentHeight <= printableHeight) {
      pdf.addImage(dataUrl, 'JPEG', margin, margin, contentWidth, contentHeight, undefined, 'FAST');
    } else if (contentHeight <= printableHeight * 1.12) {
      // Slightly taller than one page: shrink to fit instead of spilling a near-empty second page
      const scale = printableHeight / contentHeight;
      const w = contentWidth * scale;
      pdf.addImage(dataUrl, 'JPEG', margin + (contentWidth - w) / 2, margin, w, printableHeight, undefined, 'FAST');
    } else {
      let remaining = contentHeight;
      let offsetY = margin;
      let pageIdx = 0;

      // stop when only a sliver (< 6 mm) is left, so no blank trailing pages are created
      while (remaining > 6) {
        if (pageIdx > 0) {
          pdf.addPage();
        }
        pdf.addImage(dataUrl, 'JPEG', margin, offsetY, contentWidth, contentHeight, undefined, 'FAST');
        remaining -= printableHeight;
        offsetY -= printableHeight;
        pageIdx++;
      }
    }

    return pdf.output('blob');
  } finally {
    root.unmount();
    host.remove();
  }
}

export function triggerPdfBlobDownload(blob: Blob, fileName: string): void {
  const cleanName = fileName.toLowerCase().endsWith('.pdf') ? fileName : `${fileName}.pdf`;
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = cleanName;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export function buildPdfPropsFromExportRecord(
  record: CustomerPdfExport,
  isArabic: boolean
): Omit<CfmPdfReportViewProps, 'forPdfCapture'> {
  const cfm = record.calculated_cfm || 0;
  const volumeM3 = record.volume_m3 ?? record.length * record.width * record.height;
  const volumeCuFt = volumeM3 * 35.3147;
  const displacementM3H = Math.round(cfm * 1.699);
  const airChanges = record.required_ach ?? 12;

  const matchedNames = record.matched_models && record.matched_models.length > 0
    ? record.matched_models
    : record.suggested_model
      ? [record.suggested_model]
      : [];

  const matchedModels: CfmPdfModelItem[] = matchedNames.map((name) => {
    const found = DEFAULT_CFM_REPORT_MODELS.find(
      (m) => m.name.toLowerCase() === name.toLowerCase()
    );
    if (found) return found;
    return {
      name,
      min: 0,
      max: Math.max(cfm, 100),
      capacityTextAr: `قدرة سحب حتى ${Math.max(cfm, 100)} CFM`,
      capacityTextEn: `Extraction capacity up to ${Math.max(cfm, 100)} CFM`,
      noiseAr: 'تشغيل هندسي معتمد',
      noiseEn: 'Certified mechanical operation',
      storeUrl: 'https://alhulafa.com',
    };
  });

  const primaryModel =
    matchedModels[0] ||
    DEFAULT_CFM_REPORT_MODELS.find((m) => m.max >= cfm) ||
    DEFAULT_CFM_REPORT_MODELS[DEFAULT_CFM_REPORT_MODELS.length - 1];

  return {
    reportId: record.reference,
    currentDate: new Date(record.created_at).toLocaleDateString(isArabic ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }),
    isArabic,
    length: record.length,
    width: record.width,
    height: record.height,
    airChanges,
    volumeM3,
    volumeCuFt,
    displayCFM: cfm,
    displacementM3H,
    primaryModel,
    multipleUnitsCount: cfm > 1500 ? Math.ceil(cfm / 1300) : 1,
    suitableProducts: matchedModels.length > 0 ? matchedModels : [primaryModel],
  };
}
