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
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained('categories')->cascadeOnDelete();
            $table->string('slug')->unique()->index();
            $table->json('name'); // {"ar": "...", "en": "..."}
            $table->string('tag')->index(); // e.g. "FAN-PRO-200", "HEX-RAPTOR-1300"
            $table->string('image')->nullable();
            $table->json('intro'); // {"ar": "...", "en": "..."}
            $table->json('features')->nullable(); // [{"ar": "...", "en": "..."}]
            $table->json('specs')->nullable(); // {"cfm": 600, "db": 26, "pa": 380, ...}
            $table->boolean('verified')->default(true)->index();
            $table->string('source_url')->nullable();
            $table->integer('sort_order')->default(0)->index();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
