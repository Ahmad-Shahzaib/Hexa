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
        Schema::table('products', function (Blueprint $table) {
            $table->string('video_url')->nullable()->after('source_url');
            $table->json('video_title')->nullable()->after('video_url');
            $table->json('videos')->nullable()->after('video_title');
            $table->json('downloadable_resources')->nullable()->after('videos');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn(['video_url', 'video_title', 'videos', 'downloadable_resources']);
        });
    }
};
