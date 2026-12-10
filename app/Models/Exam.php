<?php

namespace App\Models;

use Database\Factories\ExamFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;

class Exam extends Model
{
    /** @use HasFactory<ExamFactory> */
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'type',
        'description',
        'auto_publish_ai',
        'is_active',
    ];

    protected $casts = [
        'auto_publish_ai' => 'boolean',
        'is_active' => 'boolean',
    ];

    /** @return HasMany<Subject, $this> */
    public function subjects(): HasMany
    {
        return $this->hasMany(Subject::class);
    }

    /** @return HasMany<WeeklySet, $this> */
    public function weeklySets(): HasMany
    {
        return $this->hasMany(WeeklySet::class);
    }

    /** @return HasManyThrough<Question, Subject, $this> */
    public function questions(): HasManyThrough
    {
        return $this->hasManyThrough(Question::class, Subject::class, 'exam_id', 'chapter_id')
            ->join('chapters', 'questions.chapter_id', '=', 'chapters.id')
            ->join('subjects', 'chapters.subject_id', '=', 'subjects.id');
    }
}
