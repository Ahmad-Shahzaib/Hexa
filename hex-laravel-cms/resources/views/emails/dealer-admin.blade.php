<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New HEX Dealer Application</title>
    <style>
        body { margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; -webkit-font-smoothing: antialiased; }
        .wrapper { width: 100%; table-layout: fixed; background-color: #f1f5f9; padding: 30px 10px; }
        .main-card { max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 14px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
        .top-accent { height: 5px; background: linear-gradient(90deg, #e51924 0%, #ff4d4d 100%); }
        .header { background-color: #111625; padding: 24px 30px; text-align: left; }
        .brand-title { color: #ffffff; font-size: 22px; font-weight: 800; letter-spacing: 0.5px; margin: 0; }
        .brand-subtitle { color: #e51924; font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; margin-top: 4px; }
        .content { padding: 30px; }
        .badge { display: inline-block; padding: 5px 12px; border-radius: 9999px; font-size: 12px; font-weight: 700; background-color: #ede9fe; color: #5b21b6; text-transform: uppercase; letter-spacing: 0.5px; }
        .heading { font-size: 20px; font-weight: 700; color: #0f172a; margin: 14px 0 6px 0; }
        .subheading { font-size: 14px; color: #64748b; margin: 0 0 24px 0; }
        .data-table { width: 100%; border-collapse: separate; border-spacing: 0; margin-bottom: 24px; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; }
        .data-table tr:nth-child(even) { background-color: #f8fafc; }
        .data-table td { padding: 12px 16px; font-size: 13px; border-bottom: 1px solid #f1f5f9; vertical-align: top; }
        .data-table tr:last-child td { border-bottom: none; }
        .label { font-weight: 600; color: #475569; width: 38%; }
        .value { color: #0f172a; font-weight: 500; }
        .action-button { display: inline-block; background-color: #e51924; color: #ffffff !important; padding: 12px 28px; font-size: 14px; font-weight: 700; text-decoration: none; border-radius: 8px; margin: 10px 0 20px 0; }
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
                <div class="brand-subtitle">Commercial Partnerships Division</div>
            </div>
            <div class="content">
                <span class="badge">New Dealer Application</span>
                <h1 class="heading">Authorized Distributor Registration</h1>
                <p class="subheading">Application Reference: <strong>#{{ $referenceNumber }}</strong> &bull; Submitted {{ $application->created_at ? $application->created_at->format('Y-m-d H:i') : now()->format('Y-m-d H:i') }} (KSA Time)</p>

                <table class="data-table">
                    <tr>
                        <td class="label">Company Name:</td>
                        <td class="value"><strong style="font-size: 15px; color: #e51924;">{{ $application->company_name }}</strong></td>
                    </tr>
                    @if(!empty($application->cr_number))
                    <tr>
                        <td class="label">CR Number:</td>
                        <td class="value"><code>{{ $application->cr_number }}</code></td>
                    </tr>
                    @endif
                    <tr>
                        <td class="label">Contact Person:</td>
                        <td class="value"><strong>{{ $application->contact_person }}</strong> ({{ ucfirst($application->role ?? 'Representative') }})</td>
                    </tr>
                    <tr>
                        <td class="label">Phone / WhatsApp:</td>
                        <td class="value">
                            <a href="tel:{{ $application->phone }}" style="color: #0f172a; font-weight: 600; text-decoration: none;">{{ $application->phone }}</a>
                            @php
                                $cleanPhone = preg_replace('/[^0-9]/', '', (string)$application->phone);
                            @endphp
                            @if(!empty($cleanPhone))
                                &nbsp;&bull;&nbsp;
                                <a href="https://wa.me/{{ $cleanPhone }}" target="_blank" style="color: #16a34a; font-weight: 600; text-decoration: none;">Chat on WhatsApp</a>
                            @endif
                        </td>
                    </tr>
                    @if(!empty($application->email))
                    <tr>
                        <td class="label">Email Address:</td>
                        <td class="value"><a href="mailto:{{ $application->email }}" style="color: #e51924; text-decoration: none;">{{ $application->email }}</a></td>
                    </tr>
                    @endif
                    <tr>
                        <td class="label">Region & City:</td>
                        <td class="value">{{ $application->region ?? '-' }} &bull; {{ $application->city ?? '-' }}</td>
                    </tr>
                    @if(!empty($application->business_type))
                    <tr>
                        <td class="label">Business Type:</td>
                        <td class="value" style="text-transform: capitalize;">{{ $application->business_type }}</td>
                    </tr>
                    @endif
                    @if(!empty($application->branches_count))
                    <tr>
                        <td class="label">Branches Count:</td>
                        <td class="value">{{ $application->branches_count }} branch(es)</td>
                    </tr>
                    @endif
                    @if(!empty($application->expected_monthly_volume))
                    <tr>
                        <td class="label">Expected Volume:</td>
                        <td class="value"><strong>{{ $application->expected_monthly_volume }}</strong></td>
                    </tr>
                    @endif
                    <tr>
                        <td class="label">Has Showroom:</td>
                        <td class="value">{{ ucfirst($application->has_existing_showroom ?? 'yes') }}</td>
                    </tr>
                    @if(!empty($application->categories) && is_array($application->categories))
                    <tr>
                        <td class="label">Categories of Interest:</td>
                        <td class="value">{{ implode(', ', $application->categories) }}</td>
                    </tr>
                    @endif
                    @if(!empty($application->notes))
                    <tr>
                        <td class="label">Applicant Notes:</td>
                        <td class="value" style="white-space: pre-line; line-height: 1.5;">{{ $application->notes }}</td>
                    </tr>
                    @endif
                    <tr>
                        <td class="label">Official Documents:</td>
                        <td class="value">
                            @php
                                $docCount = count($application->attachments ?? []) 
                                    + (!empty($application->cr_certificate_path) ? 1 : 0)
                                    + (!empty($application->tax_certificate_path) ? 1 : 0)
                                    + (!empty($application->national_address_certificate_path) ? 1 : 0);
                            @endphp
                            <strong>{{ $docCount }} document(s) uploaded</strong> (CR, VAT, National Address)
                        </td>
                    </tr>
                </table>

                <div style="text-align: center;">
                    <a href="{{ $adminUrl }}" class="action-button" target="_blank">Review Application in Admin Panel</a>
                </div>
            </div>
            <div class="footer">
                <p><strong>HEX Industrial KSA</strong> &bull; Commercial Partnerships Division</p>
                <p>Automated verification dispatch &bull; Kingdom of Saudi Arabia</p>
            </div>
        </div>
    </div>
</body>
</html>
