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
        Schema::create('consultation_quotes', function (Blueprint $table) {
            $table->id();
            $table->enum('source', ['home_consultation', 'contact_page', 'cfm_calculator', 'product_page'])->default('contact_page')->index();
            $table->string('name');
            $table->string('phone')->index();
            $table->string('email')->nullable();
            $table->string('city')->nullable();
            $table->enum('project_type', ['villa', 'commercial', 'hospitality', 'industrial'])->default('villa')->index();
            $table->string('suggested_model')->nullable();
            $table->integer('calculated_cfm')->nullable();
            $table->text('message')->nullable();
            $table->enum('status', ['new', 'contacted', 'boq_sent', 'closed', 'cancelled'])->default('new')->index();
            $table->text('admin_notes')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('consultation_quotes');
    }
};
