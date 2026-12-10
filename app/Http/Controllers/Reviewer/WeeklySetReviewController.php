<?php

namespace App\Http\Controllers\Reviewer;

use App\Http\Controllers\Controller;
use App\Models\Question;
use App\Models\WeeklySet;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class WeeklySetReviewController extends Controller
{
    public function index(): Response
    {
        $sets = WeeklySet::with('exam')
            ->orderByDesc('week_start_date')
            ->get();

        return Inertia::render('Reviewer/WeeklySetReview', [
            'sets' => $sets,
        ]);
    }

    public function show(WeeklySet $weeklySet): Response
    {
        $weeklySet->load(['exam', 'questions.chapter']);

        return Inertia::render('Reviewer/WeeklySetReview', [
            'set' => $weeklySet,
            'questions' => $weeklySet->questions,
        ]);
    }

    public function approve(Question $question): RedirectResponse
    {
        $question->update(['status' => 'published']);

        return back()->with('success', 'Question approved.');
    }

    public function archive(Question $question): RedirectResponse
    {
        $question->update(['status' => 'archived']);

        return back()->with('success', 'Question archived.');
    }

    public function publishSet(WeeklySet $weeklySet): RedirectResponse
    {
        $weeklySet->update(['status' => 'published']);

        $weeklySet->questions()
            ->where('status', 'draft')
            ->update(['status' => 'published']);

        return back()->with('success', 'Weekly set published.');
    }
}
