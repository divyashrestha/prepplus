<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('questions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('chapter_id')->constrained()->cascadeOnDelete();
            $table->foreignId('chapter_topic_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('weekly_set_id')->nullable()->constrained()->nullOnDelete();
            $table->string('source')->default('manual')->comment('manual or ai_weekly');
            $table->string('question_type')->comment('single_choice, multi_select, true_false, fill_blank, passage_based, audio_prompt');
            $table->longText('passage_or_context')->nullable();
            $table->string('media_url')->nullable();
            $table->unsignedTinyInteger('audio_max_plays')->nullable();
            $table->text('prompt_text');
            $table->json('options')->nullable();
            $table->json('correct_answer');
            $table->longText('explanation');
            $table->string('difficulty')->default('medium');
            $table->string('status')->default('draft')->comment('draft, published, archived');
            $table->timestamps();

            $table->index(['chapter_id', 'status']);
            $table->index(['chapter_topic_id', 'source']);
            $table->index(['weekly_set_id', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('questions');
    }
};
