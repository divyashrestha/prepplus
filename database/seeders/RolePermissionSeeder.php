<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        // Create permissions
        $permissions = [
            // Exam management
            'view exams',
            'create exams',
            'edit exams',
            'delete exams',
            // Subject management
            'view subjects',
            'create subjects',
            'edit subjects',
            'delete subjects',
            // Chapter management
            'view chapters',
            'create chapters',
            'edit chapters',
            'delete chapters',
            // Question management
            'view questions',
            'create questions',
            'edit questions',
            'delete questions',
            // Weekly set management
            'view weekly sets',
            'create weekly sets',
            'edit weekly sets',
            'delete weekly sets',
            'publish weekly sets',
            // Reviewer actions
            'review ai questions',
            'approve ai questions',
            'regenerate ai questions',
            // User management
            'view users',
            'edit users',
            'assign roles',
            // Student actions
            'take exams',
            'view results',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission, 'guard_name' => 'web']);
        }

        // Create roles
        $superAdmin = Role::firstOrCreate(['name' => 'super-admin', 'guard_name' => 'web']);
        $admin = Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
        $reviewer = Role::firstOrCreate(['name' => 'reviewer', 'guard_name' => 'web']);
        $student = Role::firstOrCreate(['name' => 'student', 'guard_name' => 'web']);

        // Assign permissions to roles
        $superAdmin->givePermissionTo(Permission::all());

        $admin->givePermissionTo([
            'view exams',
            'create exams',
            'edit exams',
            'delete exams',
            'view subjects',
            'create subjects',
            'edit subjects',
            'delete subjects',
            'view chapters',
            'create chapters',
            'edit chapters',
            'delete chapters',
            'view questions',
            'create questions',
            'edit questions',
            'delete questions',
            'view weekly sets',
            'create weekly sets',
            'edit weekly sets',
            'delete weekly sets',
            'publish weekly sets',
            'view users',
            'edit users',
            'assign roles',
        ]);

        $reviewer->givePermissionTo([
            'view exams',
            'view subjects',
            'view chapters',
            'view questions',
            'view weekly sets',
            'review ai questions',
            'approve ai questions',
            'regenerate ai questions',
        ]);

        $student->givePermissionTo([
            'view exams',
            'view subjects',
            'view chapters',
            'take exams',
            'view results',
        ]);
    }
}
