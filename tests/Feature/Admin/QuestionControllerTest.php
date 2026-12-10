<?php

use App\Models\Chapter;
use App\Models\Exam;
use App\Models\Question;
use App\Models\Subject;
use App\Models\User;

beforeEach(function () {
    $this->admin = User::factory()->create()->assignRole('admin');
    $this->exam = Exam::factory()->create();
    $this->subject = Subject::factory()->for($this->exam)->create();
    $this->chapter = Chapter::factory()->for($this->subject)->create();
    $this->actingAs($this->admin);
});

it('can index questions for a chapter', function () {
    Question::factory()->for($this->chapter)->create(['prompt_text' => 'Test Question']);

    $this->get(route('admin.chapters.questions.index', $this->chapter))
        ->assertOk()
        ->assertSee('Test Question');
});

it('can create a question', function () {
    $this->post(route('admin.chapters.questions.store', $this->chapter), [
        'chapter_id' => $this->chapter->id,
        'source' => 'manual',
        'question_type' => 'single_choice',
        'prompt_text' => 'What is the capital of France?',
        'options' => [
            ['id' => 'A', 'text' => 'Paris'],
            ['id' => 'B', 'text' => 'London'],
            ['id' => 'C', 'text' => 'Berlin'],
            ['id' => 'D', 'text' => 'Madrid'],
        ],
        'correct_answer' => [
            'selected_ids' => ['A'],
            'accepted_values' => null,
            'case_sensitive' => null,
        ],
        'explanation' => 'Paris is the capital of France.',
        'difficulty' => 'easy',
        'status' => 'published',
    ])->assertRedirect(route('admin.chapters.questions.index', $this->chapter));

    expect(Question::where('prompt_text', 'What is the capital of France?')->exists())->toBeTrue();
});

it('can update a question', function () {
    $question = Question::factory()->for($this->chapter)->create();

    $this->put(route('admin.questions.update', $question), [
        'chapter_id' => $question->chapter_id,
        'source' => $question->source,
        'question_type' => $question->question_type,
        'prompt_text' => 'Updated Question',
        'options' => $question->options,
        'correct_answer' => $question->correct_answer,
        'explanation' => $question->explanation,
        'difficulty' => $question->difficulty,
        'status' => $question->status,
    ])->assertRedirect(route('admin.chapters.questions.index', $this->chapter));

    expect($question->fresh()->prompt_text)->toBe('Updated Question');
});

it('can delete a question', function () {
    $question = Question::factory()->for($this->chapter)->create();

    $this->delete(route('admin.questions.destroy', $question))
        ->assertRedirect(route('admin.chapters.questions.index', $this->chapter));

    expect(Question::find($question->id))->toBeNull();
});
