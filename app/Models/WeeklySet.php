<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class WeeklySet extends Model
{
    protected $fillable = [
        'exam_id',
        'title',
        'week_start_date',
        'status',
        'generated_at',
    ];

    protected $casts = [
        'week_start_date' => 'date',
        'generated_at' => 'datetime',
    ];

    /** @return BelongsTo<Exam, $this> */
    public function exam(): BelongsTo
    {
        return $this->belongsTo(Exam::class);
    }

    /** @return HasMany<Question, $this> */
    public function questions(): HasMany
    {
        return $this->hasMany(Question::class);
    }

    /** @return HasMany<UserAttempt, $this> */
    public function userAttempts(): HasMany
    {
        return $this->hasMany(UserAttempt::class);
    }
}
