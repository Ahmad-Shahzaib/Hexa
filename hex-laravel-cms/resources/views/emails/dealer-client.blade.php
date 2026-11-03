<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>تأكيد استلام طلب اعتماد موزع - HEX Industrial KSA</title>
    <style>
        body { margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Tahoma, Arial, sans-serif; color: #1e293b; -webkit-font-smoothing: antialiased; }
        .wrapper { width: 100%; table-layout: fixed; background-color: #f1f5f9; padding: 30px 10px; }
        .main-card { max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 14px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
        .top-accent { height: 5px; background: linear-gradient(90deg, #e51924 0%, #ff4d4d 100%); }
        .header { background-color: #111625; padding: 24px 30px; text-align: right; }
        .brand-title { color: #ffffff; font-size: 22px; font-weight: 800; letter-spacing: 0.5px; margin: 0; }
        .brand-subtitle { color: #e51924; font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; margin-top: 4px; }
        .content { padding: 30px; }
        .badge { display: inline-block; padding: 5px 12px; border-radius: 9999px; font-size: 12px; font-weight: 700; background-color: #ede9fe; color: #5b21b6; }
        .heading { font-size: 20px; font-weight: 800; color: #0f172a; margin: 14px 0 8px 0; }
        .subheading { font-size: 14px; color: #475569; margin: 0 0 20px 0; line-height: 1.6; }
        .ref-box { background-color: #f8fafc; border: 1px dashed #cbd5e1; border-radius: 8px; padding: 14px 18px; margin-bottom: 24px; text-align: center; }
        .ref-title { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 700; letter-spacing: 1px; margin-bottom: 4px; }
        .ref-code { font-size: 18px; font-weight: 800; color: #e51924; letter-spacing: 1px; }
        .data-table { width: 100%; border-collapse: separate; border-spacing: 0; margin-bottom: 24px; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; text-align: right; }
        .data-table tr:nth-child(even) { background-color: #f8fafc; }
        .data-table td { padding: 10px 14px; font-size: 13px; border-bottom: 1px solid #f1f5f9; }
        .data-table tr:last-child td { border-bottom: none; }
        .label { font-weight: 600; color: #475569; width: 40%; }
        .value { color: #0f172a; font-weight: 500; }
        .en-section { margin-top: 24px; padding-top: 20px; border-top: 1px solid #e2e8f0; direction: ltr; text-align: left; font-size: 13px; color: #64748b; line-height: 1.6; }
        .en-heading { font-size: 15px; font-weight: 700; color: #1e293b; margin: 0 0 6px 0; }
        .contact-cta { background-color: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 16px; margin-top: 20px; text-align: center; }
        .cta-btn { display: inline-block; background-color: #e51924; color: #ffffff !important; padding: 10px 24px; font-size: 13px; font-weight: 700; text-decoration: none; border-radius: 6px; margin-top: 10px; }
        .footer { background-color: #0b0f19; padding: 20px 30px; text-align: center; color: #94a3b8; font-size: 12px; border-top: 1px solid #1e293b; direction: rtl; }
        .footer p { margin: 4px 0; }
    </style>
</head>
<body>
    <div class="wrapper">
        <div class="main-card">
            <div class="top-accent"></div>
            <div class="header">
                <div class="brand-title">HEX <span style="color: #e51924;">INDUSTRIAL</span> KSA</div>
                <div class="brand-subtitle">شراكة التوزيع والاعتماد التجاري</div>
            </div>
            <div class="content">
                <span class="badge">تم استلام طلب الاعتماد التجاري &#10004;</span>
                <h1 class="heading">السادة / {{ $application->company_name }} المحترمين</h1>
                <p class="subheading">
                    تحية طيبة، يسرنا في <strong>HEX Industrial KSA</strong> استلام طلبكم للانضمام إلى شبكة الموزعين المعتمدين في المملكة العربية السعودية مع الوثائق الرسمية المرفقة.
                </p>

                <div class="ref-box">
                    <div class="ref-title">رقم ملف الاعتماد / Application Reference</div>
                    <div class="ref-code">#{{ $referenceNumber }}</div>
                </div>

                <table class="data-table">
                    <tr>
                        <td class="label">اسم المنشأة:</td>
                        <td class="value"><strong>{{ $application->company_name }}</strong></td>
                    </tr>
                    @if(!empty($application->cr_number))
                    <tr>
                        <td class="label">رقم السجل التجاري:</td>
                        <td class="value"><code>{{ $application->cr_number }}</code></td>
                    </tr>
                    @endif
                    <tr>
                        <td class="label">ممثل المنشأة:</td>
                        <td class="value">{{ $application->contact_person }} ({{ ucfirst($application->role ?? 'المسؤول') }})</td>
                    </tr>
                    <tr>
                        <td class="label">المنطقة والمدينة:</td>
                        <td class="value">{{ $application->region ?? '-' }} &bull; {{ $application->city ?? '-' }}</td>
                    </tr>
                    @if(!empty($application->expected_monthly_volume))
                    <tr>
                        <td class="label">حجم التوريد المتوقع:</td>
                        <td class="value"><strong>{{ $application->expected_monthly_volume }}</strong></td>
                    </tr>
                    @endif
                </table>

                <p style="font-size: 13px; color: #475569; line-height: 1.6;">
                    تخضع جميع الطلبات لمراجعة دقيقة من قِبل إدارة الشراكات التجارية للتحقق من السجل التجاري والقدرة التوزيعية. سيتواصل معكم مدير التوزيع التجاري خلال <strong>24 ساعة عمل</strong> لمناقشة بنود اتفاقية الموزع المعتمد وشروط الأسعار والضمانات.
                </p>

                <div class="contact-cta">
                    <div style="font-weight: 700; color: #991b1b; font-size: 14px;">للتواصل المباشر مع إدارة التوزيع والمبيعات التجارية:</div>
                    <div style="font-size: 12px; color: #7f1d1d; margin-top: 4px;">الدمام &bull; الرياض &bull; جدة</div>
                    <a href="https://wa.me/966138000000" class="cta-btn" target="_blank">&#128172; محادثة مباشرة عبر الواتساب التجاري</a>
                </div>

                <div class="en-section">
                    <div class="en-heading">Authorized Dealer Application Confirmation</div>
                    <p style="margin: 0 0 6px 0;">Dear <strong>{{ $application->company_name }}</strong>,</p>
                    <p style="margin: 0;">We have received your authorized dealer application and accompanying official documents (Reference <strong>#{{ $referenceNumber }}</strong>). Our Commercial Partnerships Directorate will review your application and contact your designated representative within 24 business hours.</p>
                </div>
            </div>
            <div class="footer">
                <p><strong>HEX Industrial KSA</strong> &bull; المملكة العربية السعودية</p>
                <p>إدارة التوزيع والمبيعات التجارية &bull; هاتف: <span dir="ltr">+966 13 800 0000</span> &bull; info@hex.sa</p>
                <p style="font-size: 11px; color: #64748b; margin-top: 8px;">&copy; {{ date('Y') }} HEX Industrial KSA. All rights reserved.</p>
            </div>
        </div>
    </div>
</body>
</html>
