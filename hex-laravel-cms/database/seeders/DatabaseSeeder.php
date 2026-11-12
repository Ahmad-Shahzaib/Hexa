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
        User::updateOrCreate(
            ['email' => 'admin@gmail.com'],
            [
                'name' => 'HEX Chief Engineer',
                'password' => Hash::make('12345678'),
                'user_type' => User::TYPE_INTERNAL,
                'role' => User::ROLE_ADMIN,
                'is_active' => true,
                'email_verified_at' => now(),
            ]
        );

        // Demo Content Editor
        User::updateOrCreate(
            ['email' => 'editor@hex.sa'],
            [
                'name' => 'Tariq Content Lead',
                'password' => Hash::make('12345678'),
                'user_type' => User::TYPE_INTERNAL,
                'role' => User::ROLE_CONTENT_EDITOR,
                'is_active' => true,
                'email_verified_at' => now(),
            ]
        );

        // Demo Sales Specialist
        User::updateOrCreate(
            ['email' => 'sales@hex.sa'],
            [
                'name' => 'Fahad Al-Otaibi (Sales)',
                'password' => Hash::make('12345678'),
                'user_type' => User::TYPE_INTERNAL,
                'role' => User::ROLE_SALES,
                'is_active' => true,
                'email_verified_at' => now(),
            ]
        );

        // Demo Author / Technical Writer
        User::updateOrCreate(
            ['email' => 'author@hex.sa'],
            [
                'name' => 'Eng. Sara Al-Ghamdi (Author)',
                'password' => Hash::make('12345678'),
                'user_type' => User::TYPE_INTERNAL,
                'role' => User::ROLE_AUTHOR,
                'is_active' => true,
                'email_verified_at' => now(),
            ]
        );

        // Demo External Registered Customer
        User::updateOrCreate(
            ['email' => 'customer@gmail.com'],
            [
                'name' => 'Ahmed Al-Shehri',
                'password' => Hash::make('12345678'),
                'user_type' => User::TYPE_EXTERNAL,
                'role' => User::ROLE_CUSTOMER,
                'company' => 'Al-Shehri Contracting Co.',
                'phone' => '+966 50 123 4567',
                'is_active' => true,
                'email_verified_at' => now(),
            ]
        );

        // 2. Call Domain Seeders in Logical Order
        $this->call([
            RolePermissionSeeder::class,
            CategorySeeder::class,
            ProductSeeder::class,
            ProjectSeeder::class,
            ArticleSeeder::class,
            PageSectionSeeder::class,
            SettingSeeder::class,
        ]);
    }
}
