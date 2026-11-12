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
        Schema::table('users', function (Blueprint $table) {
            $table->string('user_type', 30)->default('internal')->index()->after('email');
            $table->string('role', 40)->default('admin')->index()->after('user_type');
            $table->string('company')->nullable()->after('role');
            $table->string('phone')->nullable()->after('company');
            $table->boolean('is_active')->default(true)->index()->after('phone');
            $table->timestamp('last_login_at')->nullable()->after('is_active');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'user_type',
                'role',
                'company',
                'phone',
                'is_active',
                'last_login_at',
            ]);
        });
    }
};
