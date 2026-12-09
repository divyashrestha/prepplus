<?php

namespace App\Services\Exam;

use App\Models\Question;
use App\Models\UserAttempt;
use Illuminate\Support\Collection;

class ExamScoringService
{
    /**
     * Score a completed exam attempt.
     *
     * @param  Collection<int, Question>  $questions
     * @param  array<int, mixed>  $answers  Question ID => selected answer payload
     * @return array{score: float, correct_count: int, total_questions: int}
     */
    /** @param Collection<int, Question> $questions
     * @param  array<int, mixed>  $answers
     * @return array{score: float, correct_count: int, total_questions: int} */
    public function score(Collection $questions, array $answers): array
    {
        $total = $questions->count();
        $correct = 0;

        foreach ($questions as $key => $question) {
            $userAnswer = $answers[$question->id ?? $key] ?? null;

            if ($this->isCorrect($question, $userAnswer)) {
                $correct++;
            }
        }

        $score = $total > 0 ? round(($correct / $total) * 100, 2) : 0.0;

        return [
            'score' => $score,
            'correct_count' => $correct,
            'total_questions' => $total,
        ];
    }

    /**
     * Check if a user's answer is correct for the given question.
     */
    public function isCorrect(Question $question, mixed $userAnswer): bool
    {
        if ($userAnswer === null) {
            return false;
        }

        $correctAnswer = $question->correct_answer;

        return match ($question->question_type) {
            'single_choice', 'true_false' => $this->scoreSingleChoice($correctAnswer, $userAnswer),
            'multi_select' => $this->scoreMultiSelect($correctAnswer, $userAnswer),
            'fill_blank' => $this->scoreFillBlank($correctAnswer, $userAnswer),
            'passage_based' => $this->scoreSingleChoice($correctAnswer, $userAnswer),
            'audio_prompt' => $this->scoreSingleChoice($correctAnswer, $userAnswer),
            default => false,
        };
    }

    /**
     * Score single-choice questions (strict match).
     */
    /** @param array<string, mixed> $correctAnswer */
    protected function scoreSingleChoice(array $correctAnswer, mixed $userAnswer): bool
    {
        $correctIds = $correctAnswer['selected_ids'] ?? [];

        if (! is_array($userAnswer)) {
            $userAnswer = [$userAnswer];
        }

        return count($correctIds) === count($userAnswer)
            && empty(array_diff($correctIds, $userAnswer));
    }

    /**
     * Score multi-select questions (strict all-or-nothing).
     */
    /** @param array<string, mixed> $correctAnswer */
    protected function scoreMultiSelect(array $correctAnswer, mixed $userAnswer): bool
    {
        $correctIds = $correctAnswer['selected_ids'] ?? [];

        if (! is_array($userAnswer)) {
            $userAnswer = [];
        }

        return count($correctIds) === count($userAnswer)
            && empty(array_diff($correctIds, $userAnswer));
    }

    /**
     * Score fill-in-the-blank questions.
     */
    /** @param array<string, mixed> $correctAnswer */
    protected function scoreFillBlank(array $correctAnswer, mixed $userAnswer): bool
    {
        $acceptedValues = $correctAnswer['accepted_values'] ?? [];
        $caseSensitive = $correctAnswer['case_sensitive'] ?? false;

        if (! is_string($userAnswer)) {
            return false;
        }

        foreach ($acceptedValues as $accepted) {
            if ($caseSensitive) {
                if ($userAnswer === $accepted) {
                    return true;
                }
            } else {
                if (strcasecmp($userAnswer, $accepted) === 0) {
                    return true;
                }
            }
        }

        return false;
    }

    /**
     * Create a UserAttempt record from scored results.
     */
    /**
     * @param  Collection<int, Question>  $questions
     * @param  array<int, mixed>  $answers
     */
    public function createAttempt(
        int $userId,
        int $examId,
        ?int $chapterId,
        ?int $weeklySetId,
        Collection $questions,
        array $answers,
        ?int $durationSeconds = null,
    ): UserAttempt {
        $result = $this->score($questions, $answers);

        return UserAttempt::create([
            'user_id' => $userId,
            'exam_id' => $examId,
            'chapter_id' => $chapterId,
            'weekly_set_id' => $weeklySetId,
            'score' => $result['score'],
            'correct_count' => $result['correct_count'],
            'total_questions' => $result['total_questions'],
            'duration_seconds' => $durationSeconds,
            'answers_payload' => $answers,
            'completed_at' => now(),
        ]);
    }
}
