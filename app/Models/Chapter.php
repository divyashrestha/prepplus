<?php

namespace App\Models;

use Database\Factories\ChapterFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Chapter extends Model
{
    /** @use HasFactory<ChapterFactory> */
    use HasFactory;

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

    /** @return BelongsTo<Subject, $this> */
    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class);
    }

    /** @return HasMany<ChapterTopic, $this> */
    public function topics(): HasMany
    {
        return $this->hasMany(ChapterTopic::class)->orderBy('order_index');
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
