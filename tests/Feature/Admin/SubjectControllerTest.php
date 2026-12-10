<?php

use App\Models\Exam;
use App\Models\Subject;
use App\Models\User;

beforeEach(function () {
    $this->admin = User::factory()->create()->assignRole('admin');
    $this->exam = Exam::factory()->create();
    $this->actingAs($this->admin);
});

it('can index subjects for an exam', function () {
    Subject::factory()->for($this->exam)->create(['title' => 'Test Subject']);

    $this->get(route('admin.exams.subjects.index', $this->exam))
        ->assertOk()
        ->assertSee('Test Subject');
});

it('can create a subject', function () {
    $this->post(route('admin.exams.subjects.store', $this->exam), [
        'exam_id' => $this->exam->id,
        'title' => 'New Subject',
        'slug' => 'new-subject',
        'order_index' => 0,
    ])->assertRedirect(route('admin.exams.subjects.index', $this->exam));

    expect(Subject::where('slug', 'new-subject')->exists())->toBeTrue();
});

it('can update a subject', function () {
    $subject = Subject::factory()->for($this->exam)->create(['title' => 'Old Title']);

    $this->put(route('admin.subjects.update', $subject), [
        'title' => 'Updated Title',
        'slug' => $subject->slug,
        'exam_id' => $subject->exam_id,
        'order_index' => 0,
    ])->assertRedirect(route('admin.exams.subjects.index', $this->exam));

    expect($subject->fresh()->title)->toBe('Updated Title');
});

it('can delete a subject', function () {
    $subject = Subject::factory()->for($this->exam)->create();

    $this->delete(route('admin.subjects.destroy', $subject))
        ->assertRedirect(route('admin.exams.subjects.index', $this->exam));

    expect(Subject::find($subject->id))->toBeNull();
});
