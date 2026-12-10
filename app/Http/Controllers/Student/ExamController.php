<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Chapter;
use App\Models\Question;
use App\Models\UserAttempt;
use App\Models\WeeklySet;
use App\Services\Exam\ExamScoringService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ExamController extends Controller
{
    public function __construct(private ExamScoringService $scoring) {}

    public function startChapter(Chapter $chapter): Response
    {
        $questions = $chapter->questions()
            ->where('status', 'published')
            ->orderBy('id')
            ->get();

        return Inertia::render('Student/ExamPlayer', [
            'title' => $chapter->title.' — Practice',
            'questions' => $questions,
            'chapter' => $chapter,
            'weeklySet' => null,
            'timeLimit' => null,
        ]);
    }

    public function startWeeklySet(WeeklySet $weeklySet): Response
    {
        $questions = $weeklySet->questions()
            ->where('status', 'published')
            ->orderBy('id')
            ->get();

        return Inertia::render('Student/ExamPlayer', [
            'title' => $weeklySet->title,
            'questions' => $questions,
            'chapter' => null,
            'weeklySet' => $weeklySet,
            'timeLimit' => 30 * 60, // 30 minutes
        ]);
    }

    public function submit(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'exam_id' => ['required', 'exists:exams,id'],
            'chapter_id' => ['nullable', 'exists:chapters,id'],
            'weekly_set_id' => ['nullable', 'exists:weekly_sets,id'],
            'answers' => ['required', 'array'],
            'duration_seconds' => ['nullable', 'integer'],
        ]);

        $questions = collect();
        if ($validated['chapter_id']) {
            $questions = Question::where('chapter_id', $validated['chapter_id'])
                ->where('status', 'published')
                ->get();
        } elseif ($validated['weekly_set_id']) {
            $questions = Question::where('weekly_set_id', $validated['weekly_set_id'])
                ->where('status', 'published')
                ->get();
        }

        $attempt = $this->scoring->createAttempt(
            $request->user()->id,
            $validated['exam_id'],
            $validated['chapter_id'] ?? null,
            $validated['weekly_set_id'] ?? null,
            $questions,
            $validated['answers'],
            $validated['duration_seconds'] ?? null,
        );

        return redirect()->route('student.exam.result', $attempt->id);
    }

    public function result(UserAttempt $attempt): Response
    {
        $attempt->load(['exam', 'chapter', 'weeklySet']);

        $questions = collect();
        if ($attempt->chapter_id) {
            $questions = Question::where('chapter_id', $attempt->chapter_id)->where('status', 'published')->get();
        } elseif ($attempt->weekly_set_id) {
            $questions = Question::where('weekly_set_id', $attempt->weekly_set_id)->where('status', 'published')->get();
        }

        return Inertia::render('Student/ExamResult', [
            'attempt' => $attempt,
            'questions' => $questions,
        ]);
    }
}
