<?php

namespace App\Exports;

use App\Models\ConsultationQuote;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;

class ConsultationQuotesExport implements FromCollection, WithHeadings, WithMapping, ShouldAutoSize
{
    /**
     * @return \Illuminate\Support\Collection
     */
    public function collection()
    {
        return ConsultationQuote::orderBy('created_at', 'desc')->get();
    }

    /**
     * @param ConsultationQuote $quote
     * @return array
     */
    public function map($quote): array
    {
        return [
            $quote->id,
            $quote->created_at->format('Y-m-d H:i'),
            $quote->name,
            $quote->phone,
            $quote->email ?? '-',
            $quote->city ?? '-',
            strtoupper($quote->project_type),
            $quote->source,
            $quote->suggested_model ?? '-',
            $quote->calculated_cfm ? $quote->calculated_cfm . ' CFM' : '-',
            strtoupper($quote->status),
            $quote->message ?? '-',
            $quote->admin_notes ?? '-',
        ];
    }

    /**
     * @return array
     */
    public function headings(): array
    {
        return [
            'ID #',
            'Date Submitted',
            'Client / Engineer Name',
            'Phone',
            'Email',
            'City',
            'Project Type',
            'Source Form',
            'Suggested HEX Model',
            'Calculated CFM',
            'Status',
            'Client Requirements / Message',
            'Internal Admin Notes',
        ];
    }
}
