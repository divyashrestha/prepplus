<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Chapter extends Model
{
    protected $fillable = [
        'subject_id',
        'title',
        'slug',
        'summary',
        'content_markdown',
        'estimated_minutes',
        'order_index',
    ];

    protected $casts = [
        'estimated_minutes' => 'integer',
        'order_index' => 'integer',
    ];

    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class);
    }

    public function topics(): HasMany
    {
        return $this->hasMany(ChapterTopic::class)->orderBy('order_index');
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
