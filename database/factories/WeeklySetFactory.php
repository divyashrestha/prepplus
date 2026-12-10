<?php

namespace Database\Factories;

use App\Models\WeeklySet;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<WeeklySet>
 */
class WeeklySetFactory extends Factory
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
            'title' => 'PrepPlus Weekly Challenge — Week of '.$this->faker->date(),
            'week_start_date' => $this->faker->dateTimeBetween('-4 weeks')->format('Y-m-d'),
            'status' => 'pending_review',
            'generated_at' => now(),
        ];
    }
}
