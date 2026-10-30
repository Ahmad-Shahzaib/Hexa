<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('dealer_applications', function (Blueprint $table) {
            $table->json('cr_certificates')->nullable()->after('cr_certificate_name');
            $table->json('tax_certificates')->nullable()->after('tax_certificate_name');
            $table->json('national_address_certificates')->nullable()->after('national_address_certificate_name');
            $table->json('additional_documents')->nullable()->after('additional_document_name');
            $table->json('attachments')->nullable()->after('additional_documents');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('dealer_applications', function (Blueprint $table) {
            $table->dropColumn([
                'cr_certificates',
                'tax_certificates',
                'national_address_certificates',
                'additional_documents',
                'attachments',
            ]);
        });
    }
};
