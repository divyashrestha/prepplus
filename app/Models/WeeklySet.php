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

    public function exam(): BelongsTo
    {
        return $this->belongsTo(Exam::class);
    }

    public function questions(): HasMany
    {
        return $this->hasMany(Question::class);
    }

    public function userAttempts(): HasMany
    {
        return $this->hasMany(UserAttempt::class);
    }
}
