<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customer_pdf_exports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('report_title');
            $table->string('room_type', 120);
            $table->string('room_name')->nullable();
            $table->decimal('length', 8, 2);
            $table->decimal('width', 8, 2);
            $table->decimal('height', 8, 2);
            $table->decimal('volume_m3', 10, 2)->nullable();
            $table->decimal('required_ach', 6, 2)->nullable();
            $table->integer('calculated_cfm');
            $table->string('suggested_model')->nullable();
            $table->json('matched_models')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('customer_pdf_exports');
    }
};
