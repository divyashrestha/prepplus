<?php

namespace Database\Factories;

use App\Models\ChapterTopic;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ChapterTopic>
 */
class ChapterTopicFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'chapter_id' => 1,
            'title' => $this->faker->words(3, true),
            'slug' => $this->faker->unique()->slug(3),
            'summary' => $this->faker->sentence(),
            'content_markdown' => $this->faker->paragraphs(2, true),
            'order_index' => $this->faker->numberBetween(0, 10),
            'is_published' => true,
        ];
    }
}
