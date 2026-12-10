<?php

use App\Models\Question;
use App\Services\Exam\ExamScoringService;

beforeEach(function () {
    $this->service = new ExamScoringService;
});

it('scores single choice question correctly', function () {
    $question = new Question;
    $question->question_type = 'single_choice';
    $question->correct_answer = ['selected_ids' => ['A'], 'accepted_values' => null, 'case_sensitive' => null];

    expect($this->service->isCorrect($question, ['A']))->toBeTrue();
    expect($this->service->isCorrect($question, ['B']))->toBeFalse();
});

it('scores multi select question correctly', function () {
    $question = new Question;
    $question->question_type = 'multi_select';
    $question->correct_answer = ['selected_ids' => ['A', 'C'], 'accepted_values' => null, 'case_sensitive' => null];

    expect($this->service->isCorrect($question, ['A', 'C']))->toBeTrue();
    expect($this->service->isCorrect($question, ['A']))->toBeFalse();
    expect($this->service->isCorrect($question, ['A', 'B', 'C']))->toBeFalse();
});

it('scores fill blank question correctly (case insensitive)', function () {
    $question = new Question;
    $question->question_type = 'fill_blank';
    $question->correct_answer = [
        'selected_ids' => null,
        'accepted_values' => ['aspirin', 'Acetylsalicylic acid'],
        'case_sensitive' => false,
    ];

    expect($this->service->isCorrect($question, 'aspirin'))->toBeTrue();
    expect($this->service->isCorrect($question, 'ASPIRIN'))->toBeTrue();
    expect($this->service->isCorrect($question, 'ibuprofen'))->toBeFalse();
});

it('scores fill blank question correctly (case sensitive)', function () {
    $question = new Question;
    $question->question_type = 'fill_blank';
    $question->correct_answer = [
        'selected_ids' => null,
        'accepted_values' => ['aspirin'],
        'case_sensitive' => true,
    ];

    expect($this->service->isCorrect($question, 'aspirin'))->toBeTrue();
    expect($this->service->isCorrect($question, 'ASPIRIN'))->toBeFalse();
});

it('scores full exam attempt', function () {
    $questions = collect([
        (new Question)->forceFill([
            'question_type' => 'single_choice',
            'correct_answer' => ['selected_ids' => ['A'], 'accepted_values' => null, 'case_sensitive' => null],
        ]),
        (new Question)->forceFill([
            'question_type' => 'multi_select',
            'correct_answer' => ['selected_ids' => ['A', 'C'], 'accepted_values' => null, 'case_sensitive' => null],
        ]),
        (new Question)->forceFill([
            'question_type' => 'fill_blank',
            'correct_answer' => ['selected_ids' => null, 'accepted_values' => ['aspirin'], 'case_sensitive' => false],
        ]),
    ]);

    $answers = [
        0 => ['A'],
        1 => ['A', 'C'],
        2 => 'ASPIRIN',
    ];

    $result = $this->service->score($questions, $answers);

    expect($result['score'])->toBe(100.0);
    expect($result['correct_count'])->toBe(3);
    expect($result['total_questions'])->toBe(3);
});

it('handles partial scores', function () {
    $questions = collect([
        (new Question)->forceFill([
            'question_type' => 'single_choice',
            'correct_answer' => ['selected_ids' => ['A'], 'accepted_values' => null, 'case_sensitive' => null],
        ]),
        (new Question)->forceFill([
            'question_type' => 'single_choice',
            'correct_answer' => ['selected_ids' => ['B'], 'accepted_values' => null, 'case_sensitive' => null],
        ]),
    ]);

    $answers = [
        0 => ['A'],
        1 => ['A'],
    ];

    $result = $this->service->score($questions, $answers);

    expect($result['score'])->toBe(50.0);
    expect($result['correct_count'])->toBe(1);
    expect($result['total_questions'])->toBe(2);
});
