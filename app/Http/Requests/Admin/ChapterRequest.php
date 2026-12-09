<?php

namespace App\Http\Requests\Admin;

use App\Models\Chapter;
use Illuminate\Foundation\Http\FormRequest;

class ChapterRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->hasRole('admin') || $this->user()?->hasRole('super-admin');
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'subject_id' => ['required', 'exists:subjects,id'],
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:255', 'unique:chapters,slug,'.($this->route('chapter') instanceof Chapter ? $this->route('chapter')->id : null).',id,subject_id,'.$this->input('subject_id')],
            'summary' => ['nullable', 'string'],
            'content_markdown' => ['nullable', 'string'],
            'estimated_minutes' => ['nullable', 'integer', 'min:1'],
            'order_index' => ['integer', 'min:0'],
        ];
    }
}
