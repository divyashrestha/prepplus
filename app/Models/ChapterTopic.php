<?php

namespace App\Models;

use Database\Factories\ChapterTopicFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ChapterTopic extends Model
{
    /** @use HasFactory<ChapterTopicFactory> */
    use HasFactory;

    protected $fillable = [
        'chapter_id',
        'title',
        'slug',
        'summary',
        'content_markdown',
        'order_index',
        'is_published',
    ];

    protected $casts = [
        'order_index' => 'integer',
        'is_published' => 'boolean',
    ];

    /** @return BelongsTo<Chapter, $this> */
    public function chapter(): BelongsTo
    {
        return $this->belongsTo(Chapter::class);
    }

    /** @return HasMany<Question, $this> */
    public function questions(): HasMany
    {
        return $this->hasMany(Question::class);
    }
}
