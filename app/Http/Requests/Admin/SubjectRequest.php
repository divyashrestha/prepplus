<?php

namespace App\Http\Requests\Admin;

use App\Models\Subject;
use Illuminate\Foundation\Http\FormRequest;

class SubjectRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->hasRole('admin') || $this->user()?->hasRole('super-admin');
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'exam_id' => ['required', 'exists:exams,id'],
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:255', 'unique:subjects,slug,'.($this->route('subject') instanceof Subject ? $this->route('subject')->id : null).',id,exam_id,'.$this->input('exam_id')],
            'order_index' => ['integer', 'min:0'],
        ];
    }
}
