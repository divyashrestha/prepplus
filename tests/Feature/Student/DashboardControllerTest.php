<?php

use App\Models\Exam;
use App\Models\User;

beforeEach(function () {
    $this->student = User::factory()->create()->assignRole('student');
    $this->actingAs($this->student);
});

it('can view dashboard', function () {
    Exam::factory()->create(['is_active' => true]);

    $this->get(route('student.dashboard'))
        ->assertOk()
        ->assertSee('dashboard');
});

it('shows exam selector with active exams', function () {
    Exam::factory()->create(['title' => 'Pharmacy', 'is_active' => true]);
    Exam::factory()->create(['title' => 'IELTS', 'is_active' => true]);

    $this->get(route('student.dashboard'))
        ->assertOk()
        ->assertSee('Pharmacy')
        ->assertSee('IELTS');
});
