<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ChapterTopic extends Model
{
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

    public function chapter(): BelongsTo
    {
        return $this->belongsTo(Chapter::class);
    }

    public function questions(): HasMany
    {
        return $this->hasMany(Question::class);
    }
}
