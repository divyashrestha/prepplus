<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SubjectRequest;
use App\Models\Exam;
use App\Models\Subject;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class SubjectController extends Controller
{
    public function index(Exam $exam): Response
    {
        $subjects = $exam->subjects()->withCount('chapters')->orderBy('order_index')->get();

        return Inertia::render('Admin/Subjects/Index', [
            'exam' => $exam,
            'subjects' => $subjects,
        ]);
    }

    public function create(Exam $exam): Response
    {
        return Inertia::render('Admin/Subjects/Create', [
            'exam' => $exam,
        ]);
    }

    public function store(SubjectRequest $request): RedirectResponse
    {
        Subject::create($request->validated());

        return redirect()->route('admin.exams.subjects.index', $request->input('exam_id'))
            ->with('success', 'Subject created successfully.');
    }

    public function show(Subject $subject): Response
    {
        $subject->load('exam', 'chapters');

        return Inertia::render('Admin/Subjects/Show', [
            'subject' => $subject,
        ]);
    }

    public function edit(Subject $subject): Response
    {
        $subject->load('exam');

        return Inertia::render('Admin/Subjects/Edit', [
            'subject' => $subject,
        ]);
    }

    public function update(SubjectRequest $request, Subject $subject): RedirectResponse
    {
        $subject->update($request->validated());

        return redirect()->route('admin.exams.subjects.index', $subject->exam_id)
            ->with('success', 'Subject updated successfully.');
    }

    public function destroy(Subject $subject): RedirectResponse
    {
        $examId = $subject->exam_id;
        $subject->delete();

        return redirect()->route('admin.exams.subjects.index', $examId)
            ->with('success', 'Subject deleted successfully.');
    }
}
