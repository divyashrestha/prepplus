<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use Illuminate\Support\Facades\Artisan;
use Laravel\Fortify\Features;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

abstract class TestCase extends BaseTestCase
{
    protected function skipUnlessFortifyHas(string $feature, ?string $message = null): void
    {
        if (! Features::enabled($feature)) {
            $this->markTestSkipped($message ?? "Fortify feature [{$feature}] is not enabled.");
        }
    }

    protected function setUp(): void
    {
        parent::setUp();

        // Run all migrations including Spatie Permission
        Artisan::call('migrate', ['--force' => true]);

        // Seed roles and permissions
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        $permissions = [
            'view exams', 'create exams', 'edit exams', 'delete exams',
            'view subjects', 'create subjects', 'edit subjects', 'delete subjects',
            'view chapters', 'create chapters', 'edit chapters', 'delete chapters',
            'view questions', 'create questions', 'edit questions', 'delete questions',
            'view weekly sets', 'create weekly sets', 'edit weekly sets', 'delete weekly sets',
            'publish weekly sets', 'review ai questions', 'approve ai questions', 'regenerate ai questions',
            'view users', 'edit users', 'assign roles',
            'take exams', 'view results',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission, 'guard_name' => 'web']);
        }

        $superAdmin = Role::firstOrCreate(['name' => 'super-admin', 'guard_name' => 'web']);
        $admin = Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
        $reviewer = Role::firstOrCreate(['name' => 'reviewer', 'guard_name' => 'web']);
        $student = Role::firstOrCreate(['name' => 'student', 'guard_name' => 'web']);

        $superAdmin->givePermissionTo(Permission::all());

        $admin->givePermissionTo([
            'view exams', 'create exams', 'edit exams', 'delete exams',
            'view subjects', 'create subjects', 'edit subjects', 'delete subjects',
            'view chapters', 'create chapters', 'edit chapters', 'delete chapters',
            'view questions', 'create questions', 'edit questions', 'delete questions',
            'view weekly sets', 'create weekly sets', 'edit weekly sets', 'delete weekly sets',
            'publish weekly sets', 'view users', 'edit users', 'assign roles',
        ]);

        $reviewer->givePermissionTo([
            'view exams', 'view subjects', 'view chapters', 'view questions',
            'view weekly sets', 'review ai questions', 'approve ai questions', 'regenerate ai questions',
        ]);

        $student->givePermissionTo([
            'view exams', 'view subjects', 'view chapters', 'take exams', 'view results',
        ]);
    }
}
