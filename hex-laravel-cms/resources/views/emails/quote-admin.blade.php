<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New HEX Consultation Inquiry</title>
    <style>
        body { margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; -webkit-font-smoothing: antialiased; }
        .wrapper { width: 100%; table-layout: fixed; background-color: #f1f5f9; padding: 30px 10px; }
        .main-card { max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 14px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
        .top-accent { height: 5px; background: linear-gradient(90deg, #e51924 0%, #ff4d4d 100%); }
        .header { background-color: #111625; padding: 24px 30px; text-align: left; }
        .brand-title { color: #ffffff; font-size: 22px; font-weight: 800; letter-spacing: 0.5px; margin: 0; }
        .brand-subtitle { color: #e51924; font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; margin-top: 4px; }
        .content { padding: 30px; }
        .badge { display: inline-block; padding: 5px 12px; border-radius: 9999px; font-size: 12px; font-weight: 700; background-color: #fee2e2; color: #b91c1c; text-transform: uppercase; letter-spacing: 0.5px; }
        .heading { font-size: 20px; font-weight: 700; color: #0f172a; margin: 14px 0 6px 0; }
        .subheading { font-size: 14px; color: #64748b; margin: 0 0 24px 0; }
        .data-table { width: 100%; border-collapse: separate; border-spacing: 0; margin-bottom: 24px; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; }
        .data-table tr:nth-child(even) { background-color: #f8fafc; }
        .data-table td { padding: 12px 16px; font-size: 13px; border-bottom: 1px solid #f1f5f9; vertical-align: top; }
        .data-table tr:last-child td { border-bottom: none; }
        .label { font-weight: 600; color: #475569; width: 35%; }
        .value { color: #0f172a; font-weight: 500; }
        .action-button { display: inline-block; background-color: #e51924; color: #ffffff !important; padding: 12px 28px; font-size: 14px; font-weight: 700; text-decoration: none; border-radius: 8px; margin: 10px 0 20px 0; }
        .quick-contact { margin-top: 10px; font-size: 13px; color: #64748b; }
        .quick-contact a { color: #e51924; text-decoration: none; font-weight: 600; margin-right: 12px; }
        .footer { background-color: #0b0f19; padding: 20px 30px; text-align: center; color: #94a3b8; font-size: 12px; border-top: 1px solid #1e293b; }
        .footer p { margin: 4px 0; }
    </style>
</head>
<body>
    <div class="wrapper">
        <div class="main-card">
            <div class="top-accent"></div>
            <div class="header">
                <div class="brand-title">HEX <span style="color: #e51924;">INDUSTRIAL</span> KSA</div>
                <div class="brand-subtitle">Commercial & Engineering Notification</div>
            </div>
            <div class="content">
                <span class="badge">New Lead Notification</span>
                <h1 class="heading">Consultation / Quote Inquiry</h1>
                <p class="subheading">Reference: <strong>#{{ $referenceNumber }}</strong> &bull; Received {{ $quote->created_at ? $quote->created_at->format('Y-m-d H:i') : now()->format('Y-m-d H:i') }} (KSA Time)</p>

                <table class="data-table">
                    <tr>
                        <td class="label">Client / Engineer:</td>
                        <td class="value"><strong>{{ $quote->name }}</strong></td>
                    </tr>
                    <tr>
                        <td class="label">Phone / WhatsApp:</td>
                        <td class="value">
                            <a href="tel:{{ $quote->phone }}" style="color: #0f172a; font-weight: 600; text-decoration: none;">{{ $quote->phone }}</a>
                            @php
                                $cleanPhone = preg_replace('/[^0-9]/', '', (string)$quote->phone);
                            @endphp
                            @if(!empty($cleanPhone))
                                &nbsp;&bull;&nbsp;
                                <a href="https://wa.me/{{ $cleanPhone }}" target="_blank" style="color: #16a34a; font-weight: 600; text-decoration: none;">Chat on WhatsApp</a>
                            @endif
                        </td>
                    </tr>
                    @if(!empty($quote->email))
                    <tr>
                        <td class="label">Email Address:</td>
                        <td class="value"><a href="mailto:{{ $quote->email }}" style="color: #e51924; text-decoration: none;">{{ $quote->email }}</a></td>
                    </tr>
                    @endif
                    <tr>
                        <td class="label">Project Sector:</td>
                        <td class="value" style="text-transform: capitalize;"><strong>{{ $quote->project_type ?? 'General' }}</strong></td>
                    </tr>
                    @if(!empty($quote->city))
                    <tr>
                        <td class="label">Project Location:</td>
                        <td class="value">{{ $quote->city }}</td>
                    </tr>
                    @endif
                    @if(!empty($quote->suggested_model))
                    <tr>
                        <td class="label">Suggested Model:</td>
                        <td class="value" style="color: #e51924; font-weight: 700;">{{ $quote->suggested_model }}</td>
                    </tr>
                    @endif
                    @if(!empty($quote->calculated_cfm))
                    <tr>
                        <td class="label">Calculated CFM:</td>
                        <td class="value"><strong>{{ number_format($quote->calculated_cfm) }} CFM</strong></td>
                    </tr>
                    @endif
                    <tr>
                        <td class="label">Inquiry Source:</td>
                        <td class="value" style="color: #64748b;">{{ str_replace('_', ' ', ucfirst($quote->source ?? 'contact_page')) }}</td>
                    </tr>
                    @if(!empty($quote->message))
                    <tr>
                        <td class="label">Message / Notes:</td>
                        <td class="value">
                            <div style="background-color: #f1f5f9; border-left: 3px solid #e51924; padding: 10px 14px; border-radius: 4px; white-space: pre-line; line-height: 1.6; font-size: 13.5px; color: #0f172a;">
                                {{ $quote->message }}
                            </div>
                        </td>
                    </tr>
                    @endif
                    @if(!empty($quote->document_name))
                    <tr>
                        <td class="label">Attached File:</td>
                        <td class="value" style="color: #0284c7; font-weight: 600;">{{ $quote->document_name }}</td>
                    </tr>
                    @endif
                </table>

                <div style="text-align: center;">
                    <a href="{{ $adminUrl }}" class="action-button" target="_blank">Open in Admin Panel</a>
                </div>
            </div>
            <div class="footer">
                <p><strong>HEX Industrial KSA</strong> &bull; Mechanical Ventilation & Water Solutions</p>
                <p>This automated notification was generated by the HEX Digital Platform.</p>
            </div>
        </div>
    </div>
</body>
</html>
