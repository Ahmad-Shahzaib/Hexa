<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (!Schema::hasColumn('users', 'name_ar')) {
                $table->string('name_ar')->nullable()->after('name');
            }
            if (!Schema::hasColumn('users', 'name_en')) {
                $table->string('name_en')->nullable()->after('name_ar');
            }
            if (!Schema::hasColumn('users', 'job_title_ar')) {
                $table->string('job_title_ar')->nullable()->after('company');
            }
            if (!Schema::hasColumn('users', 'job_title_en')) {
                $table->string('job_title_en')->nullable()->after('job_title_ar');
            }
        });

        Schema::table('roles', function (Blueprint $table) {
            if (!Schema::hasColumn('roles', 'description_ar')) {
                $table->text('description_ar')->nullable()->after('description');
            }
            if (!Schema::hasColumn('roles', 'description_en')) {
                $table->text('description_en')->nullable()->after('description_ar');
            }
        });

        // Backfill name_en and description_en where blank so existing records display cleanly
        DB::table('users')
            ->whereNull('name_en')
            ->update(['name_en' => DB::raw('name')]);

        DB::table('roles')
            ->whereNull('description_en')
            ->whereNotNull('description')
            ->update(['description_en' => DB::raw('description')]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $dropCols = array_values(array_filter(
                ['name_ar', 'name_en', 'job_title_ar', 'job_title_en'],
                fn ($c) => Schema::hasColumn('users', $c)
            ));
            if (!empty($dropCols)) {
                $table->dropColumn($dropCols);
            }
        });

        Schema::table('roles', function (Blueprint $table) {
            $dropCols = array_values(array_filter(
                ['description_ar', 'description_en'],
                fn ($c) => Schema::hasColumn('roles', $c)
            ));
            if (!empty($dropCols)) {
                $table->dropColumn($dropCols);
            }
        });
    }
};
