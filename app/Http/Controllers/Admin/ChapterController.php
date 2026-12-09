<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ChapterRequest;
use App\Models\Chapter;
use App\Models\Subject;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ChapterController extends Controller
{
    public function index(Subject $subject): Response
    {
        $chapters = $subject->chapters()->withCount('questions')->orderBy('order_index')->get();

        return Inertia::render('Admin/Chapters/Index', [
            'subject' => $subject->load('exam'),
            'chapters' => $chapters,
        ]);
    }

    public function create(Subject $subject): Response
    {
        return Inertia::render('Admin/Chapters/Create', [
            'subject' => $subject->load('exam'),
        ]);
    }

    public function store(ChapterRequest $request): RedirectResponse
    {
        $chapter = Chapter::create($request->validated());

        return redirect()->route('admin.subjects.chapters.index', $request->input('subject_id'))
            ->with('success', 'Chapter created successfully.');
    }

    public function show(Chapter $chapter): Response
    {
        $chapter->load('subject.exam', 'topics', 'questions');

        return Inertia::render('Admin/Chapters/Show', [
            'chapter' => $chapter,
        ]);
    }

    public function edit(Chapter $chapter): Response
    {
        $chapter->load('subject.exam');

        return Inertia::render('Admin/Chapters/Edit', [
            'chapter' => $chapter,
        ]);
    }

    public function update(ChapterRequest $request, Chapter $chapter): RedirectResponse
    {
        $chapter->update($request->validated());

        return redirect()->route('admin.subjects.chapters.index', $chapter->subject_id)
            ->with('success', 'Chapter updated successfully.');
    }

    public function destroy(Chapter $chapter): RedirectResponse
    {
        $subjectId = $chapter->subject_id;
        $chapter->delete();

        return redirect()->route('admin.subjects.chapters.index', $subjectId)
            ->with('success', 'Chapter deleted successfully.');
    }
}
