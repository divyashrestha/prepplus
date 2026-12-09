<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class QuestionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->hasRole('admin') || $this->user()?->hasRole('super-admin');
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'chapter_id' => ['required', 'exists:chapters,id'],
            'chapter_topic_id' => ['nullable', 'exists:chapter_topics,id'],
            'weekly_set_id' => ['nullable', 'exists:weekly_sets,id'],
            'source' => ['required', 'in:manual,ai_weekly'],
            'question_type' => ['required', 'in:single_choice,multi_select,true_false,fill_blank,passage_based,audio_prompt'],
            'passage_or_context' => ['nullable', 'string'],
            'media_url' => ['nullable', 'string', 'max:500'],
            'audio_max_plays' => ['nullable', 'integer', 'min:1', 'max:10'],
            'prompt_text' => ['required', 'string', 'min:5'],
            'options' => ['nullable', 'array'],
            'options.*.id' => ['required_with:options', 'string'],
            'options.*.text' => ['required_with:options', 'string'],
            'correct_answer' => ['required', 'array'],
            'correct_answer.selected_ids' => ['nullable', 'array'],
            'correct_answer.selected_ids.*' => ['string'],
            'correct_answer.accepted_values' => ['nullable', 'array'],
            'correct_answer.accepted_values.*' => ['string'],
            'correct_answer.case_sensitive' => ['nullable', 'boolean'],
            'explanation' => ['required', 'string', 'min:10'],
            'difficulty' => ['required', 'in:easy,medium,hard'],
            'status' => ['required', 'in:draft,published,archived'],
        ];
    }
}
