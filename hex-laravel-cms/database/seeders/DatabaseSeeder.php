<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Create Default Super Admin User for Filament
        User::firstOrCreate(
            ['email' => 'admin@hex-sa.com'],
            [
                'name' => 'HEX Chief Engineer',
                'password' => Hash::make('hexAdmin2026!'),
                'email_verified_at' => now(),
            ]
        );

        // 2. Call Domain Seeders in Logical Order
        $this->call([
            CategorySeeder::class,
            ProductSeeder::class,
            ProjectSeeder::class,
            ArticleSeeder::class,
            PageSectionSeeder::class,
            SettingSeeder::class,
        ]);
    }
}
