<?php

namespace Database\Factories;

use App\Models\Chapter;
use App\Models\Question;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Question>
 */
class QuestionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $questionTypes = ['single_choice', 'multi_select', 'true_false', 'fill_blank', 'passage_based'];
        $difficulties = ['easy', 'medium', 'hard'];

        return [
            'chapter_id' => 1,
            'source' => 'manual',
            'question_type' => $this->faker->randomElement($questionTypes),
            'passage_or_context' => $this->faker->optional()->paragraph(),
            'media_url' => $this->faker->optional()->url(),
            'audio_max_plays' => $this->faker->optional()->numberBetween(1, 2),
            'prompt_text' => $this->faker->sentence(),
            'options' => [
                ['id' => 'A', 'text' => $this->faker->sentence()],
                ['id' => 'B', 'text' => $this->faker->sentence()],
                ['id' => 'C', 'text' => $this->faker->sentence()],
                ['id' => 'D', 'text' => $this->faker->sentence()],
            ],
            'correct_answer' => [
                'selected_ids' => ['A'],
                'accepted_values' => null,
                'case_sensitive' => null,
            ],
            'explanation' => $this->faker->paragraph(),
            'difficulty' => $this->faker->randomElement($difficulties),
            'status' => 'published',
        ];
    }

    public function singleChoice(): static
    {
        return $this->state(fn () => ['question_type' => 'single_choice']);
    }

    public function multiSelect(): static
    {
        return $this->state(fn () => [
            'question_type' => 'multi_select',
            'options' => collect(range('A', 'E'))->map(fn ($id) => ['id' => $id, 'text' => $this->faker->sentence()])->toArray(),
            'correct_answer' => ['selected_ids' => ['A', 'C'], 'accepted_values' => null, 'case_sensitive' => null],
        ]);
    }

    public function fillBlank(): static
    {
        return $this->state(fn () => [
            'question_type' => 'fill_blank',
            'options' => null,
            'correct_answer' => [
                'selected_ids' => null,
                'accepted_values' => ['correct value'],
                'case_sensitive' => false,
            ],
        ]);
    }

    public function draft(): static
    {
        return $this->state(fn () => ['status' => 'draft']);
    }

    public function aiGenerated(): static
    {
        return $this->state(fn () => ['source' => 'ai_weekly', 'status' => 'draft']);
    }
}