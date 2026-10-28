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
        Schema::create('page_sections', function (Blueprint $table) {
            $table->id();
            $table->string('page')->index(); // 'home', 'about', 'projects', 'cfm_calculator', 'contact', 'privacy', 'catalogue'
            $table->string('section_key')->unique()->index(); // e.g. 'home_hero', 'home_warranty_seal'
            $table->json('title'); // {"ar": "...", "en": "..."}
            $table->json('subtitle')->nullable(); // {"ar": "...", "en": "..."}
            $table->json('content')->nullable(); // {"ar": "...", "en": "..."}
            $table->string('media_url')->nullable();
            $table->json('meta')->nullable(); // repeater items, hud_metrics, trust_anchors, presets, pillars, etc.
            $table->integer('sort_order')->default(0)->index();
            $table->boolean('is_active')->default(true)->index();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('page_sections');
    }
};
