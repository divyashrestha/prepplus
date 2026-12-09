<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Exam extends Model
{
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

    public function subjects(): HasMany
    {
        return $this->hasMany(Subject::class);
    }

    public function weeklySets(): HasMany
    {
        return $this->hasMany(WeeklySet::class);
    }

    public function questions(): HasMany
    {
        return $this->hasManyThrough(Question::class, Subject::class, 'exam_id', 'chapter_id')
            ->join('chapters', 'questions.chapter_id', '=', 'chapters.id')
            ->join('subjects', 'chapters.subject_id', '=', 'subjects.id');
    }
}
