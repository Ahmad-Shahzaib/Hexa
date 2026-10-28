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
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique()->index();
            $table->json('title'); // {"ar": "...", "en": "..."}
            $table->enum('sector_tag', ['RESIDENTIAL', 'COMMERCIAL', 'HEAVY INDUSTRIAL', 'HOSPITALITY'])->index();
            $table->json('description'); // {"ar": "...", "en": "..."}
            $table->string('client_name')->nullable();
            $table->string('image')->nullable();
            $table->integer('sort_order')->default(0)->index();
            $table->boolean('is_featured')->default(true)->index();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
