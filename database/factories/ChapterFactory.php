<?php

namespace Database\Factories;

use App\Models\Chapter;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Chapter>
 */
class ChapterFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'subject_id' => 1,
            'title' => $this->faker->words(3, true),
            'slug' => $this->faker->unique()->slug(3),
            'summary' => $this->faker->sentence(),
            'content_markdown' => $this->faker->paragraphs(3, true),
            'estimated_minutes' => $this->faker->numberBetween(10, 60),
            'order_index' => $this->faker->numberBetween(0, 10),
        ];
    }
}
