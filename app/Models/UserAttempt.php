<?php

namespace App\Models;

use Database\Factories\UserAttemptFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UserAttempt extends Model
{
    /** @use HasFactory<UserAttemptFactory> */
    use HasFactory;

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

    /** @return BelongsTo<User, $this> */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /** @return BelongsTo<Exam, $this> */
    public function exam(): BelongsTo
    {
        return $this->belongsTo(Exam::class);
    }

    /** @return BelongsTo<Chapter, $this> */
    public function chapter(): BelongsTo
    {
        return $this->belongsTo(Chapter::class);
    }

    /** @return BelongsTo<WeeklySet, $this> */
    public function weeklySet(): BelongsTo
    {
        return $this->belongsTo(WeeklySet::class);
    }
}
