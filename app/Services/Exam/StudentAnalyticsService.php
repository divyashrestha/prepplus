<?php

namespace App\Services\Exam;

use App\Models\Chapter;
use App\Models\User;
use App\Models\UserAttempt;
use Illuminate\Support\Collection;

class StudentAnalyticsService
{
    /**
     * Get student dashboard summary data.
     *
     * @return array{chapters_studied: int, average_accuracy: float, total_attempts: int, weak_chapters: Collection<int, array{chapter: Chapter, accuracy: float}>}
     */
    /** @return array{chapters_studied: int, average_accuracy: float, total_attempts: int, weak_chapters: Collection<int, array{chapter: Chapter, accuracy: float}>} */
    public function getDashboardData(User $user, ?int $examId = null): array
    {
        $attempts = UserAttempt::where('user_id', $user->id)
            ->when($examId, fn ($q) => $q->where('exam_id', $examId))
            ->get();

        $totalAttempts = $attempts->count();
        $averageAccuracy = $totalAttempts > 0
            ? round($attempts->avg('score'), 2)
            : 0.0;

        $chaptersStudied = $attempts->pluck('chapter_id')->filter()->unique()->count();

        $weakChapters = $this->getWeakChapters($user, $examId);

        return [
            'chapters_studied' => $chaptersStudied,
            'average_accuracy' => $averageAccuracy,
            'total_attempts' => $totalAttempts,
            'weak_chapters' => $weakChapters,
        ];
    }

    /**
     * Identify chapters with accuracy below 70%.
     *
     * @return Collection<int, array{chapter: Chapter, accuracy: float}>
     */
    /** @return Collection<int, array{chapter: Chapter, accuracy: float}> */
    public function getWeakChapters(User $user, ?int $examId = null): Collection
    {
        $attempts = UserAttempt::where('user_id', $user->id)
            ->whereNotNull('chapter_id')
            ->when($examId, fn ($q) => $q->where('exam_id', $examId))
            ->with('chapter')
            ->get();

        $chapterScores = [];

        foreach ($attempts as $attempt) {
            $chapterId = $attempt->chapter_id;
            if (! isset($chapterScores[$chapterId])) {
                $chapterScores[$chapterId] = ['total' => 0, 'sum' => 0, 'chapter' => $attempt->chapter];
            }
            $chapterScores[$chapterId]['total']++;
            $chapterScores[$chapterId]['sum'] += (float) $attempt->score;
        }

        $weak = collect();

        foreach ($chapterScores as $data) {
            $accuracy = round($data['sum'] / $data['total'], 2);
            if ($accuracy < 70 && $data['chapter']) {
                $weak->push([
                    'chapter' => $data['chapter'],
                    'accuracy' => $accuracy,
                ]);
            }
        }

        return $weak->sortBy('accuracy')->values();
    }

    /**
     * Get recent attempts for a user.
     */
    /** @return Collection<int, UserAttempt> */
    public function getRecentAttempts(User $user, int $limit = 5): Collection
    {
        return UserAttempt::where('user_id', $user->id)
            ->with(['exam', 'chapter'])
            ->orderByDesc('completed_at')
            ->limit($limit)
            ->get();
    }
}
