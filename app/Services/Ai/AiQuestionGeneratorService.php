<?php

namespace App\Services\Ai;

use App\Models\Chapter;
use App\Models\Exam;
use App\Models\Question;
use Illuminate\Support\Collection;

class AiQuestionGeneratorService
{
    /**
     * Assemble context for AI question generation.
     *
     * @return array{chapter: Chapter, exam: Exam, few_shot_examples: Collection<int, Question>, dedup_history: Collection<int, string>}
     */
    public function assembleContext(Chapter $chapter, int $count = 5): array
    {
        $chapter->load('subject.exam');
        $exam = $chapter->subject->exam;

        // Few-shot style examples: up to 3 published manual questions from same chapter
        $fewShotExamples = Question::where('chapter_id', $chapter->id)
            ->where('source', 'manual')
            ->where('status', 'published')
            ->limit(3)
            ->get();

        // If none, try sibling chapters in same subject
        if ($fewShotExamples->isEmpty()) {
            $fewShotExamples = Question::whereHas('chapter', fn ($q) => $q->where('subject_id', $chapter->subject_id))
                ->where('source', 'manual')
                ->where('status', 'published')
                ->limit(3)
                ->get();
        }

        // Dedup history: last 20 ai_weekly question stems for this chapter
        $dedupHistory = Question::where('chapter_id', $chapter->id)
            ->where('source', 'ai_weekly')
            ->orderByDesc('created_at')
            ->limit(20)
            ->pluck('prompt_text');

        return [
            'chapter' => $chapter,
            'exam' => $exam,
            'few_shot_examples' => $fewShotExamples,
            'dedup_history' => $dedupHistory,
            'count' => $count,
        ];
    }

    /**
     * Build the system prompt for the LLM based on exam type.
     */
    public function buildSystemPrompt(string $examType): string
    {
        $base = 'You are an expert exam question generator. Generate questions strictly based on the provided chapter content. Return only valid JSON matching the required schema.';

        if ($examType === 'clinical') {
            return $base.' Generate realistic clinical scenarios, mechanism/interaction checks, contraindications, or dosage/monitoring questions. Mix single_choice, multi_select, and passage_based items.';
        }

        return $base.' Generate reading comprehension passages with TRUE/FALSE/NOT_GIVEN or multiple-choice items, vocabulary/collocation in context, or fill_blank items derived from the chapter text.';
    }

    /**
     * Determine the status for generated questions based on exam type and settings.
     */
    public function determineStatus(Exam $exam): string
    {
        if ($exam->type === 'clinical') {
            return 'draft';
        }

        return $exam->auto_publish_ai ? 'published' : 'draft';
    }

    /**
     * Determine the status for the weekly set based on exam type.
     */
    public function determineWeeklySetStatus(Exam $exam): string
    {
        if ($exam->type === 'clinical') {
            return 'pending_review';
        }

        return 'published';
    }
}
