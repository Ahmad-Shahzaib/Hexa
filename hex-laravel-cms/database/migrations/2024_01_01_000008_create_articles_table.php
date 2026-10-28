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
        Schema::create('articles', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique()->index();
            $table->json('title'); // {"ar": "...", "en": "..."}
            $table->string('category')->index();
            $table->json('excerpt'); // {"ar": "...", "en": "..."}
            $table->json('content'); // {"ar": "...", "en": "..."}
            $table->json('read_time')->nullable(); // {"ar": "4 دقائق للقراءة", "en": "4 min read"}
            $table->string('image')->nullable();
            $table->timestamp('published_at')->nullable()->index();
            $table->boolean('is_published')->default(true)->index();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('articles');
    }
};
