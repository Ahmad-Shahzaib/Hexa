<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>شكراً لتواصلك مع HEX Industrial KSA | Thank You for Contacting Us</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            background-color: #f1f5f9;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Tahoma, Arial, sans-serif;
            color: #1e293b;
            -webkit-font-smoothing: antialiased;
        }
        .wrapper {
            width: 100%;
            table-layout: fixed;
            background-color: #f1f5f9;
            padding: 30px 10px;
        }
        .main-card {
            max-width: 620px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 14px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.07);
            border: 1px solid #e2e8f0;
        }
        .top-accent {
            height: 6px;
            background: linear-gradient(90deg, #e51924 0%, #ff4d4d 50%, #e51924 100%);
        }
        .header {
            background-color: #0f172a;
            padding: 26px 32px;
            text-align: right;
            border-bottom: 1px solid #1e293b;
        }
        .brand-title {
            color: #ffffff;
            font-size: 24px;
            font-weight: 800;
            letter-spacing: 0.5px;
            margin: 0;
        }
        .brand-subtitle {
            color: #e51924;
            font-size: 11.5px;
            font-weight: 700;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            margin-top: 5px;
        }
        .content {
            padding: 32px;
        }
        .badge {
            display: inline-flex;
            align-items: center;
            padding: 6px 14px;
            border-radius: 9999px;
            font-size: 12.5px;
            font-weight: 700;
            background-color: #ecfdf5;
            color: #065f46;
            border: 1px solid #a7f3d0;
        }
        .heading {
            font-size: 22px;
            font-weight: 800;
            color: #0f172a;
            margin: 16px 0 10px 0;
            line-height: 1.35;
        }
        .subheading {
            font-size: 14.5px;
            color: #475569;
            margin: 0 0 22px 0;
            line-height: 1.7;
        }
        .ref-box {
            background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
            border: 1.5px dashed #cbd5e1;
            border-radius: 10px;
            padding: 16px 20px;
            margin-bottom: 26px;
            text-align: center;
        }
        .ref-title {
            font-size: 11px;
            text-transform: uppercase;
            color: #64748b;
            font-weight: 700;
            letter-spacing: 1px;
            margin-bottom: 4px;
        }
        .ref-code {
            font-size: 20px;
            font-weight: 800;
            color: #e51924;
            letter-spacing: 1.5px;
            font-family: monospace, -apple-system, sans-serif;
        }
        .ref-hint {
            font-size: 11.5px;
            color: #64748b;
            margin-top: 4px;
        }
        .section-title {
            font-size: 15px;
            font-weight: 700;
            color: #0f172a;
            margin: 20px 0 12px 0;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .data-table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            margin-bottom: 22px;
            border: 1px solid #e2e8f0;
            border-radius: 10px;
            overflow: hidden;
            text-align: right;
        }
        .data-table tr:nth-child(even) {
            background-color: #f8fafc;
        }
        .data-table td {
            padding: 11px 16px;
            font-size: 13.5px;
            border-bottom: 1px solid #f1f5f9;
            vertical-align: top;
        }
        .data-table tr:last-child td {
            border-bottom: none;
        }
        .label {
            font-weight: 600;
            color: #64748b;
            width: 38%;
        }
        .value {
            color: #0f172a;
            font-weight: 500;
        }
        .message-card {
            background-color: #f8fafc;
            border: 1px solid #e2e8f0;
            border-right: 4px solid #e51924;
            border-radius: 8px;
            padding: 14px 18px;
            margin-bottom: 24px;
            font-size: 13.5px;
            color: #1e293b;
            line-height: 1.65;
            white-space: pre-line;
        }
        .next-steps-card {
            background-color: #f0fdf4;
            border: 1px solid #bbf7d0;
            border-radius: 10px;
            padding: 16px 20px;
            margin-bottom: 24px;
        }
        .next-steps-title {
            font-size: 14px;
            font-weight: 700;
            color: #166534;
            margin-bottom: 10px;
        }
        .step-item {
            font-size: 13px;
            color: #15803d;
            margin-bottom: 8px;
            line-height: 1.5;
            display: flex;
            align-items: flex-start;
        }
        .step-num {
            display: inline-block;
            width: 20px;
            height: 20px;
            line-height: 20px;
            background-color: #16a34a;
            color: #ffffff;
            border-radius: 50%;
            text-align: center;
            font-size: 11px;
            font-weight: 700;
            margin-left: 8px;
            flex-shrink: 0;
        }
        .contact-cta {
            background: linear-gradient(135deg, #fef2f2 0%, #fff1f2 100%);
            border: 1px solid #fecaca;
            border-radius: 10px;
            padding: 18px 20px;
            margin-top: 24px;
            text-align: center;
        }
        .cta-btn {
            display: inline-block;
            background-color: #e51924;
            color: #ffffff !important;
            padding: 11px 26px;
            font-size: 13.5px;
            font-weight: 700;
            text-decoration: none;
            border-radius: 8px;
            margin: 8px 4px 0 4px;
            box-shadow: 0 2px 8px rgba(229, 25, 36, 0.25);
        }
        .cta-btn-alt {
            display: inline-block;
            background-color: #0f172a;
            color: #ffffff !important;
            padding: 11px 22px;
            font-size: 13.5px;
            font-weight: 700;
            text-decoration: none;
            border-radius: 8px;
            margin: 8px 4px 0 4px;
        }
        .en-section {
            margin-top: 28px;
            padding-top: 24px;
            border-top: 1.5px dashed #e2e8f0;
            direction: ltr;
            text-align: left;
            font-size: 13.5px;
            color: #475569;
            line-height: 1.65;
        }
        .en-heading {
            font-size: 16px;
            font-weight: 700;
            color: #0f172a;
            margin: 0 0 8px 0;
        }
        .footer {
            background-color: #0b0f19;
            padding: 24px 30px;
            text-align: center;
            color: #94a3b8;
            font-size: 12px;
            border-top: 1px solid #1e293b;
            direction: rtl;
            line-height: 1.8;
        }
        .footer p {
            margin: 4px 0;
        }
        .footer a {
            color: #cbd5e1;
            text-decoration: none;
        }
        .footer a:hover {
            color: #e51924;
        }
    </style>
</head>
<body>
    <div class="wrapper">
        <div class="main-card">
            <!-- Red Gradient Top Accent -->
            <div class="top-accent"></div>

            <!-- Header -->
            <div class="header">
                <div class="brand-title">HEX <span style="color: #e51924;">INDUSTRIAL</span> KSA</div>
                <div class="brand-subtitle">حلول التهوية الميكانيكية وتدفق المياه &bull; Mechanical Ventilation & Water Solutions</div>
            </div>

            <!-- Main Content -->
            <div class="content">
                <!-- Status Badge -->
                <div class="badge">&#10004; تم استلام رسالتك واستفسارك بنجاح</div>

                <!-- Headline -->
                <h1 class="heading">شكراً لتواصلك مع شركة HEX Industrial KSA</h1>

                <!-- Courteous Body -->
                <p class="subheading">
                    عزيزنا / عزيزتنا <strong>{{ $quote->name }}</strong> المحترم،<br>
                    نشكركم جزيل الشكر على تواصلكم معنا واهتمامكم بمنتجات وحلول <strong>HEX Industrial</strong>. نؤكد لكم استلام استفساركم ورسالتكم بنجاح عبر موقعنا الرسمي، وقد تم تسجيل الطلب وتوجيهه إلى فريق مهندسي المشاريع لمراجعته والتواصل معكم خلال <strong>24 ساعة عمل</strong>.
                </p>

                <!-- Reference Card -->
                <div class="ref-box">
                    <div class="ref-title">الرقم المرجعي للاستفسار / Inquiry Reference Number</div>
                    <div class="ref-code">#{{ $referenceNumber }}</div>
                    <div class="ref-hint">يرجى الاحتفاظ بهذا الرقم لأي متابعة أو استفسار لاحق</div>
                </div>

                <!-- Submission Summary Table -->
                <div class="section-title">ملخص تفاصيل الاستفسار المسجل:</div>
                <table class="data-table">
                    <tr>
                        <td class="label">الاسم الكامل:</td>
                        <td class="value"><strong>{{ $quote->name }}</strong></td>
                    </tr>
                    <tr>
                        <td class="label">رقم الجوال / الواتساب:</td>
                        <td class="value" dir="ltr" style="text-align: right;">
                            <strong>{{ $quote->phone }}</strong>
                        </td>
                    </tr>
                    @if(!empty($quote->email))
                    <tr>
                        <td class="label">البريد الإلكتروني:</td>
                        <td class="value" dir="ltr" style="text-align: right; color: #0284c7;">
                            {{ $quote->email }}
                        </td>
                    </tr>
                    @endif
                    <tr>
                        <td class="label">قطاع المشروع / الموضوع:</td>
                        <td class="value"><strong>{{ ucfirst($quote->project_type ?? 'عام / General') }}</strong></td>
                    </tr>
                    @if(!empty($quote->city))
                    <tr>
                        <td class="label">المدينة / الموقع:</td>
                        <td class="value">{{ $quote->city }}</td>
                    </tr>
                    @endif
                    @if(!empty($quote->suggested_model))
                    <tr>
                        <td class="label">الموديل المقترح:</td>
                        <td class="value" style="color: #e51924; font-weight: 700;">{{ $quote->suggested_model }}</td>
                    </tr>
                    @endif
                    @if(!empty($quote->calculated_cfm))
                    <tr>
                        <td class="label">تدفق الهواء المحسوب:</td>
                        <td class="value"><strong>{{ number_format($quote->calculated_cfm) }} CFM</strong></td>
                    </tr>
                    @endif
                    @if(!empty($quote->document_name))
                    <tr>
                        <td class="label">الملف / المخطط المرفق:</td>
                        <td class="value" style="color: #0284c7; font-weight: 600;">
                            &#128206; {{ $quote->document_name }}
                        </td>
                    </tr>
                    @endif
                    <tr>
                        <td class="label">وقت وتاريخ الاستلام:</td>
                        <td class="value" style="color: #64748b; font-size: 12.5px;">
                            {{ $quote->created_at ? $quote->created_at->format('Y-m-d - h:i A') : now()->format('Y-m-d - h:i A') }} (توقيت السعودية)
                        </td>
                    </tr>
                </table>

                <!-- Customer Message Box (If message is provided) -->
                @if(!empty($quote->message))
                <div class="section-title">نص رسالتكم / المواصفات المقدمة:</div>
                <div class="message-card">
                    {!! nl2br(e($quote->message)) !!}
                </div>
                @endif

                <!-- Next Steps Process -->
                <div class="next-steps-card">
                    <div class="next-steps-title">&#128337; ما هي الخطوات القادمة؟</div>
                    <div class="step-item">
                        <span class="step-num">1</span>
                        <span><strong>مراجعة المتطلبات:</strong> يقوم مهندس مشاريع مختص بتحليل المواصفات والأحمال المطلوبة.</span>
                    </div>
                    <div class="step-item">
                        <span class="step-num">2</span>
                        <span><strong>التواصل المباشر:</strong> سنتواصل معكم هاتفياً أو عبر الواتساب/البريد خلال 24 ساعة عمل لتأكيد التفاصيل.</span>
                    </div>
                    <div class="step-item">
                        <span class="step-num">3</span>
                        <span><strong>تقديم الحلول والأسعار:</strong> تزويدكم بالكتالوجات المعتمدة، كراسات المواصفات، أو عروض الأسعار الرسمية.</span>
                    </div>
                </div>

                <!-- Urgent Direct Communication Banner -->
                <div class="contact-cta">
                    <div style="font-weight: 700; color: #991b1b; font-size: 14.5px;">هل لديك متطلب هندسي عاجل أو مخططات تود مشاركتها فوراً؟</div>
                    <div style="font-size: 12.5px; color: #7f1d1d; margin-top: 4px;">فريق المهندسين والمبيعات جاهز لخدمتكم عبر القنوات المباشرة:</div>
                    <div style="margin-top: 10px;">
                        <a href="https://wa.me/966138000000" class="cta-btn" target="_blank">&#128172; محادثة فورية عبر واتساب</a>
                        <a href="tel:+966138000000" class="cta-btn-alt">&#128222; اتصال مباشر</a>
                    </div>
                </div>

                <!-- English Corporate Section -->
                <div class="en-section">
                    <div class="en-heading">Thank You for Contacting HEX Industrial KSA</div>
                    <p style="margin: 0 0 8px 0;">Dear <strong>{{ $quote->name }}</strong>,</p>
                    <p style="margin: 0 0 10px 0;">
                        Thank you for reaching out to <strong>HEX Industrial KSA</strong>. We have successfully received your inquiry (Ref: <strong>#{{ $referenceNumber }}</strong>) submitted through our official website.
                    </p>
                    <p style="margin: 0 0 10px 0;">
                        Our engineering team is currently reviewing your project requirements and specifications. A dedicated technical consultant will contact you within <strong>24 business hours</strong> via phone or email to assist you.
                    </p>
                    <p style="margin: 0; font-size: 12px; color: #94a3b8;">
                        For urgent inquiries or submittals, feel free to reply directly to this email or call our direct line at +966 13 800 0000.
                    </p>
                </div>
            </div>

            <!-- Footer -->
            <div class="footer">
                <p><strong>HEX Industrial KSA</strong> &bull; المملكة العربية السعودية</p>
                <p>المقر الرئيسي: الدمام &bull; فروعنا: الرياض &bull; جدة</p>
                <p>الهاتف الموحد: <span dir="ltr">+966 13 800 0000</span> &bull; البريد: <a href="mailto:sales@hex.sa">sales@hex.sa</a> &bull; الموقع: <a href="https://hex.sa" target="_blank">hex.sa</a></p>
                <p style="font-size: 11px; color: #64748b; margin-top: 10px;">
                    تم إرسال هذا البريد الإلكتروني التلقائي تأكيداً لاستلام استفساركم عبر منصة HEX الرقمية.<br>
                    &copy; {{ date('Y') }} HEX Industrial KSA. جميع الحقوق محفوظة.
                </p>
            </div>
        </div>
    </div>
</body>
</html>