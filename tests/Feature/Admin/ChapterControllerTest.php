<?php

use App\Models\Chapter;
use App\Models\Exam;
use App\Models\Subject;
use App\Models\User;

beforeEach(function () {
    $this->admin = User::factory()->create()->assignRole('admin');
    $this->exam = Exam::factory()->create();
    $this->subject = Subject::factory()->for($this->exam)->create();
    $this->actingAs($this->admin);
});

it('can index chapters for a subject', function () {
    Chapter::factory()->for($this->subject)->create(['title' => 'Test Chapter']);

    $this->get(route('admin.subjects.chapters.index', $this->subject))
        ->assertOk()
        ->assertSee('Test Chapter');
});

it('can create a chapter', function () {
    $this->post(route('admin.subjects.chapters.store', $this->subject), [
        'subject_id' => $this->subject->id,
        'title' => 'New Chapter',
        'slug' => 'new-chapter',
        'order_index' => 0,
        'estimated_minutes' => 30,
    ])->assertRedirect(route('admin.subjects.chapters.index', $this->subject));

    expect(Chapter::where('slug', 'new-chapter')->exists())->toBeTrue();
});

it('can update a chapter', function () {
    $chapter = Chapter::factory()->for($this->subject)->create(['title' => 'Old Title']);

    $this->put(route('admin.chapters.update', $chapter), [
        'title' => 'Updated Title',
        'slug' => $chapter->slug,
        'subject_id' => $chapter->subject_id,
        'order_index' => 0,
    ])->assertRedirect(route('admin.subjects.chapters.index', $this->subject));

    expect($chapter->fresh()->title)->toBe('Updated Title');
});

it('can delete a chapter', function () {
    $chapter = Chapter::factory()->for($this->subject)->create();

    $this->delete(route('admin.chapters.destroy', $chapter))
        ->assertRedirect(route('admin.subjects.chapters.index', $this->subject));

    expect(Chapter::find($chapter->id))->toBeNull();
});
