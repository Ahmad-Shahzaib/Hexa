<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('customer_pdf_exports', 'pdf_path')) {
            Schema::table('customer_pdf_exports', function (Blueprint $table) {
                $table->string('pdf_path')->nullable()->after('matched_models');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('customer_pdf_exports', 'pdf_path')) {
            Schema::table('customer_pdf_exports', function (Blueprint $table) {
                $table->dropColumn('pdf_path');
            });
        }
    }
};
