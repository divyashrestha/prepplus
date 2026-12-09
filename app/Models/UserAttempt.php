<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UserAttempt extends Model
{
    protected $fillable = [
        'user_id',
        'exam_id',
        'chapter_id',
        'weekly_set_id',
        'score',
        'correct_count',
        'total_questions',
        'duration_seconds',
        'answers_payload',
        'completed_at',
    ];

    protected $casts = [
        'score' => 'decimal:2',
        'correct_count' => 'integer',
        'total_questions' => 'integer',
        'duration_seconds' => 'integer',
        'answers_payload' => 'array',
        'completed_at' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function exam(): BelongsTo
    {
        return $this->belongsTo(Exam::class);
    }

    public function chapter(): BelongsTo
    {
        return $this->belongsTo(Chapter::class);
    }

    public function weeklySet(): BelongsTo
    {
        return $this->belongsTo(WeeklySet::class);
    }
}
