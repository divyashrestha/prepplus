<?php

namespace Database\Factories;

use App\Models\Exam;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Exam>
 */
class ExamFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => $this->faker->words(2, true),
            'slug' => $this->faker->unique()->slug(2),
            'type' => $this->faker->randomElement(['clinical', 'language']),
            'description' => $this->faker->sentence(),
            'auto_publish_ai' => false,
            'is_active' => true,
        ];
    }

    public function clinical(): static
    {
        return $this->state(fn () => ['type' => 'clinical', 'auto_publish_ai' => false]);
    }

    public function language(): static
    {
        return $this->state(fn () => ['type' => 'language', 'auto_publish_ai' => true]);
    }
}
