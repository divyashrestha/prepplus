<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Exam;
use App\Models\WeeklySet;
use App\Services\Exam\StudentAnalyticsService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __construct(
        private StudentAnalyticsService $analytics
    ) {}

    public function index(Request $request): Response
    {
        $examId = $request->query('exam_id');
        $exams = Exam::where('is_active', true)->orderBy('title')->get();

        $selectedExam = $examId
            ? Exam::find($examId)
            : $exams->first();

        $selectedExamId = $selectedExam instanceof Exam ? $selectedExam->id : null;

        $data = $this->analytics->getDashboardData(
            $request->user(),
            $selectedExamId
        );
        $recentAttempts = $this->analytics->getRecentAttempts($request->user());

        $weeklySet = null;
        if ($selectedExam instanceof Exam) {
            $weeklySet = WeeklySet::where('exam_id', $selectedExam->id)
                ->where('status', 'published')
                ->orderByDesc('week_start_date')
                ->first();
        }

        return Inertia::render('Student/Dashboard', [
            'exams' => $exams,
            'selectedExam' => $selectedExam,
            'dashboardData' => $data,
            'recentAttempts' => $recentAttempts,
            'weeklySet' => $weeklySet,
        ]);
    }
}
