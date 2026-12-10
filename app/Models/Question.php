<?php

namespace App\Models;

use Database\Factories\QuestionFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Question extends Model
{
    /** @use HasFactory<QuestionFactory> */
    use HasFactory;

    protected $fillable = [
        'chapter_id',
        'chapter_topic_id',
        'weekly_set_id',
        'source',
        'question_type',
        'passage_or_context',
        'media_url',
        'audio_max_plays',
        'prompt_text',
        'options',
        'correct_answer',
        'explanation',
        'difficulty',
        'status',
    ];

    protected $casts = [
        'options' => 'array',
        'correct_answer' => 'array',
        'audio_max_plays' => 'integer',
    ];

    /** @return BelongsTo<Chapter, $this> */
    public function chapter(): BelongsTo
    {
        return $this->belongsTo(Chapter::class);
    }

    /** @return BelongsTo<ChapterTopic, $this> */
    public function chapterTopic(): BelongsTo
    {
        return $this->belongsTo(ChapterTopic::class);
    }

    /** @return BelongsTo<WeeklySet, $this> */
    public function weeklySet(): BelongsTo
    {
        return $this->belongsTo(WeeklySet::class);
    }
}
