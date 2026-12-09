<?php

namespace Database\Factories;

use App\Models\UserAttempt;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<UserAttempt>
 */
class UserAttemptFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => 1,
            'exam_id' => 1,
            'chapter_id' => 1,
            'weekly_set_id' => null,
            'score' => $this->faker->randomFloat(2, 0, 100),
            'correct_count' => $this->faker->numberBetween(0, 20),
            'total_questions' => $this->faker->numberBetween(1, 20),
            'duration_seconds' => $this->faker->numberBetween(60, 3600),
            'answers_payload' => [],
            'completed_at' => now(),
        ];
    }
}
