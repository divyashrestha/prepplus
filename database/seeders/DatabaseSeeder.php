<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(RolePermissionSeeder::class);
        $this->call(ExamDataSeeder::class);

        // Create super admin user
        $superAdmin = User::factory()->create([
            'name' => 'Super Admin',
            'email' => 'superadmin@prepplus.com',
            'password' => bcrypt('password'),
        ]);
        $superAdmin->assignRole('super-admin');

        // Create admin user
        $admin = User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@prepplus.com',
            'password' => bcrypt('password'),
        ]);
        $admin->assignRole('admin');

        // Create reviewer user
        $reviewer = User::factory()->create([
            'name' => 'Reviewer User',
            'email' => 'reviewer@prepplus.com',
            'password' => bcrypt('password'),
        ]);
        $reviewer->assignRole('reviewer');

        // Create student users
        $student1 = User::factory()->create([
            'name' => 'Student One',
            'email' => 'student1@prepplus.com',
            'password' => bcrypt('password'),
        ]);
        $student1->assignRole('student');

        $student2 = User::factory()->create([
            'name' => 'Student Two',
            'email' => 'student2@prepplus.com',
            'password' => bcrypt('password'),
        ]);
        $student2->assignRole('student');

        // Create test user
        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => bcrypt('password'),
        ])->assignRole('student');
    }
}