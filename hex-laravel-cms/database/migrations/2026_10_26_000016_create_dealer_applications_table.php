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
        Schema::create('dealer_applications', function (Blueprint $table) {
            $table->id();
            $table->string('company_name');
            $table->string('cr_number')->nullable();
            $table->string('contact_person');
            $table->string('role')->nullable()->default('owner');
            $table->string('phone');
            $table->string('email')->nullable();
            $table->string('region')->nullable();
            $table->string('city')->nullable();
            $table->string('business_type')->nullable();
            $table->string('branches_count')->nullable();
            $table->json('categories')->nullable();
            $table->string('expected_monthly_volume')->nullable();
            $table->string('has_existing_showroom')->nullable()->default('yes');
            $table->text('notes')->nullable();

            // (1) Commercial Registration Certificate
            $table->string('cr_certificate_path')->nullable();
            $table->string('cr_certificate_name')->nullable();

            // (2) Tax Registration Certificate (VAT / ZATCA)
            $table->string('tax_certificate_path')->nullable();
            $table->string('tax_certificate_name')->nullable();

            // (3) National Address Certificate (SPL / National Address)
            $table->string('national_address_certificate_path')->nullable();
            $table->string('national_address_certificate_name')->nullable();

            // Status and Workflow
            $table->string('status')->default('new'); // new, under_review, approved, rejected
            $table->text('admin_notes')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('dealer_applications');
    }
};
