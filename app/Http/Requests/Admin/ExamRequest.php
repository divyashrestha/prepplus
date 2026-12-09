<?php

namespace App\Http\Requests\Admin;

use App\Models\Exam;
use Illuminate\Foundation\Http\FormRequest;

class ExamRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->hasRole('admin') || $this->user()?->hasRole('super-admin');
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:255', 'unique:exams,slug,'.($this->route('exam') instanceof Exam ? $this->route('exam')->id : null)],
            'type' => ['required', 'in:clinical,language'],
            'description' => ['nullable', 'string'],
            'auto_publish_ai' => ['boolean'],
            'is_active' => ['boolean'],
        ];
    }
}
