<?php

use App\Http\Controllers\Admin\ChapterController;
use App\Http\Controllers\Admin\ExamController;
use App\Http\Controllers\Admin\QuestionController;
use App\Http\Controllers\Admin\SubjectController;
use App\Http\Controllers\Reviewer\WeeklySetReviewController;
use App\Http\Controllers\Student\ChapterController as StudentChapterController;
use App\Http\Controllers\Student\DashboardController;
use App\Http\Controllers\Student\ExamController as StudentExamController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::get('student/dashboard', [DashboardController::class, 'index'])->name('student.dashboard');
    Route::get('student/chapters/{chapter}', [StudentChapterController::class, 'show'])->name('student.chapters.show');
    Route::get('student/exams/chapters/{chapter}', [StudentExamController::class, 'startChapter'])->name('student.exams.start-chapter');
    Route::get('student/exams/weekly-sets/{weeklySet}', [StudentExamController::class, 'startWeeklySet'])->name('student.exams.start-weekly-set');
    Route::post('student/exams/submit', [StudentExamController::class, 'submit'])->name('student.exams.submit');
    Route::get('student/exams/results/{attempt}', [StudentExamController::class, 'result'])->name('student.exam.result');
});

Route::middleware(['auth', 'verified', 'role:admin|super-admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::resource('exams', ExamController::class);
    Route::resource('exams.subjects', SubjectController::class)->shallow();
    Route::resource('subjects.chapters', ChapterController::class)->shallow();
    Route::resource('chapters.questions', QuestionController::class)->shallow();
});

Route::middleware(['auth', 'verified', 'role:reviewer|admin|super-admin'])->prefix('reviewer')->name('reviewer.')->group(function () {
    Route::get('weekly-sets', [WeeklySetReviewController::class, 'index'])->name('weekly-sets.index');
    Route::get('weekly-sets/{weeklySet}', [WeeklySetReviewController::class, 'show'])->name('weekly-sets.show');
    Route::post('questions/{question}/approve', [WeeklySetReviewController::class, 'approve'])->name('questions.approve');
    Route::post('questions/{question}/archive', [WeeklySetReviewController::class, 'archive'])->name('questions.archive');
    Route::post('weekly-sets/{weeklySet}/publish', [WeeklySetReviewController::class, 'publishSet'])->name('weekly-sets.publish');
});

require __DIR__.'/settings.php';
