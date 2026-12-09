<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Chapter;
use Inertia\Inertia;
use Inertia\Response;

class ChapterController extends Controller
{
    public function show(Chapter $chapter): Response
    {
        $chapter->load('subject.exam');

        $questions = $chapter->questions()->where('status', 'published')->get();
        $weeklyQuestions = $chapter->questions()
            ->where('source', 'ai_weekly')
            ->where('status', 'published')
            ->get();

        $prevChapter = Chapter::where('subject_id', $chapter->subject_id)
            ->where('order_index', '<', $chapter->order_index)
            ->orderByDesc('order_index')
            ->first();

        $nextChapter = Chapter::where('subject_id', $chapter->subject_id)
            ->where('order_index', '>', $chapter->order_index)
            ->orderBy('order_index')
            ->first();

        return Inertia::render('Student/ChapterShow', [
            'chapter' => $chapter,
            'questionCount' => $questions->count(),
            'weeklyQuestionCount' => $weeklyQuestions->count(),
            'prevChapter' => $prevChapter,
            'nextChapter' => $nextChapter,
        ]);
    }
}
