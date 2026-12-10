<?php

use App\Models\Exam;
use App\Models\User;

beforeEach(function () {
    $this->admin = User::factory()->create()->assignRole('admin');
    $this->actingAs($this->admin);
});

it('can index exams', function () {
    Exam::factory()->create(['title' => 'Test Exam']);

    $this->get(route('admin.exams.index'))
        ->assertOk()
        ->assertSee('Test Exam');
});

it('can create an exam', function () {
    $response = $this->post(route('admin.exams.store'), [
        'title' => 'New Exam',
        'slug' => 'new-exam',
        'type' => 'clinical',
        'description' => 'Test description',
    ]);

    $response->assertRedirect(route('admin.exams.index'));
    expect(Exam::where('slug', 'new-exam')->exists())->toBeTrue();
});

it('can update an exam', function () {
    $exam = Exam::factory()->create(['title' => 'Old Title']);

    $this->put(route('admin.exams.update', $exam), [
        'title' => 'Updated Title',
        'slug' => $exam->slug,
        'type' => $exam->type,
    ])->assertRedirect(route('admin.exams.index'));

    expect($exam->fresh()->title)->toBe('Updated Title');
});

it('can delete an exam', function () {
    $exam = Exam::factory()->create();

    $this->delete(route('admin.exams.destroy', $exam))
        ->assertRedirect(route('admin.exams.index'));

    expect(Exam::find($exam->id))->toBeNull();
});

it('validates exam creation', function () {
    $response = $this->post(route('admin.exams.store'), [])
        ->assertSessionHasErrors(['title', 'slug', 'type']);
});
