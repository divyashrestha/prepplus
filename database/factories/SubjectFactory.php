<?php

namespace Database\Factories;

use App\Models\Subject;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Subject>
 */
class SubjectFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'exam_id' => 1,
            'title' => $this->faker->words(2, true),
            'slug' => $this->faker->unique()->slug(2),
            'order_index' => $this->faker->numberBetween(0, 10),
        ];
    }
}
