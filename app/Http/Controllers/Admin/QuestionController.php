<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\QuestionRequest;
use App\Models\Chapter;
use App\Models\Question;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class QuestionController extends Controller
{
    public function index(Chapter $chapter): Response
    {
        $questions = $chapter->questions()->with('chapterTopic')->orderBy('id')->get();

        return Inertia::render('Admin/Questions/Index', [
            'chapter' => $chapter->load('subject.exam'),
            'questions' => $questions,
        ]);
    }

    public function create(Chapter $chapter): Response
    {
        $chapter->load('subject.exam', 'topics');

        return Inertia::render('Admin/Questions/Create', [
            'chapter' => $chapter,
            'topics' => $chapter->topics,
        ]);
    }

    public function store(QuestionRequest $request): RedirectResponse
    {
        Question::create($request->validated());

        return redirect()->route('admin.chapters.questions.index', $request->input('chapter_id'))
            ->with('success', 'Question created successfully.');
    }

    public function show(Question $question): Response
    {
        $question->load('chapter.subject.exam', 'chapterTopic');

        return Inertia::render('Admin/Questions/Show', [
            'question' => $question,
        ]);
    }

    public function edit(Question $question): Response
    {
        $question->load('chapter.subject.exam', 'chapterTopic');

        return Inertia::render('Admin/Questions/Edit', [
            'question' => $question,
            'topics' => $question->chapter->topics,
        ]);
    }

    public function update(QuestionRequest $request, Question $question): RedirectResponse
    {
        $question->update($request->validated());

        return redirect()->route('admin.chapters.questions.index', $question->chapter_id)
            ->with('success', 'Question updated successfully.');
    }

    public function destroy(Question $question): RedirectResponse
    {
        $chapterId = $question->chapter_id;
        $question->delete();

        return redirect()->route('admin.chapters.questions.index', $chapterId)
            ->with('success', 'Question deleted successfully.');
    }
}
