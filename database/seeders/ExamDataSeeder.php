<?php

namespace Database\Seeders;

use App\Models\Chapter;
use App\Models\ChapterTopic;
use App\Models\Exam;
use App\Models\Subject;
use Illuminate\Database\Seeder;

class ExamDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Pharmacy Exam
        $pharmacy = Exam::create([
            'title' => 'Pharmacy Registration',
            'slug' => 'pharmacy',
            'type' => 'clinical',
            'description' => 'Pharmacy licensing and registration exam covering pharmacology, therapeutics, and clinical practice.',
            'auto_publish_ai' => false,
            'is_active' => true,
        ]);

        $pharmaco = Subject::create([
            'exam_id' => $pharmacy->id,
            'title' => 'Pharmacology',
            'slug' => 'pharmacology',
            'order_index' => 1,
        ]);

        $therapeutics = Subject::create([
            'exam_id' => $pharmacy->id,
            'title' => 'Therapeutics',
            'slug' => 'therapeutics',
            'order_index' => 2,
        ]);

        $pharmacoChapter = Chapter::create([
            'subject_id' => $pharmaco->id,
            'title' => 'Antihypertensive Therapy',
            'slug' => 'antihypertensive-therapy',
            'summary' => 'Overview of antihypertensive drug classes and their mechanisms.',
            'content_markdown' => "# Antihypertensive Therapy\n\n## Introduction\nHypertension is a major risk factor for cardiovascular disease. This chapter covers the major drug classes used in antihypertensive therapy.\n\n## ACE Inhibitors\nAngiotensin-converting enzyme (ACE) inhibitors block the conversion of angiotensin I to angiotensin II, reducing vasoconstriction and aldosterone secretion.\n\n## Beta-Blockers\nBeta-adrenergic blockers reduce heart rate and cardiac output by blocking beta-1 receptors.\n\n## Calcium Channel Blockers\nCCBs inhibit calcium entry into vascular smooth muscle, causing vasodilation.",
            'estimated_minutes' => 25,
            'order_index' => 1,
        ]);

        ChapterTopic::create([
            'chapter_id' => $pharmacoChapter->id,
            'title' => 'ACE Inhibitors vs. ARBs',
            'slug' => 'ace-inhibitors-vs-arbs',
            'summary' => 'Comparison of ACE inhibitors and angiotensin receptor blockers.',
            'content_markdown' => 'ACE inhibitors and ARBs both target the renin-angiotensin-aldosterone system (RAAS), but through different mechanisms. ACE inhibitors block the enzyme that converts angiotensin I to angiotensin II, while ARBs block the angiotensin II type 1 receptor.',
            'order_index' => 1,
            'is_published' => true,
        ]);

        // IELTS Exam
        $ielts = Exam::create([
            'title' => 'IELTS Academic',
            'slug' => 'ielts-academic',
            'type' => 'language',
            'description' => 'IELTS Academic English proficiency exam.',
            'auto_publish_ai' => true,
            'is_active' => true,
        ]);

        $reading = Subject::create([
            'exam_id' => $ielts->id,
            'title' => 'Reading',
            'slug' => 'reading',
            'order_index' => 1,
        ]);

        $listening = Subject::create([
            'exam_id' => $ielts->id,
            'title' => 'Listening',
            'slug' => 'listening',
            'order_index' => 2,
        ]);

        $ieltsChapter = Chapter::create([
            'subject_id' => $reading->id,
            'title' => 'Reading Comprehension Strategies',
            'slug' => 'reading-comprehension-strategies',
            'summary' => 'Key strategies for IELTS reading comprehension.',
            'content_markdown' => "# Reading Comprehension Strategies\n\n## Skimming and Scanning\nSkimming involves reading quickly to get a general overview of the text. Scanning involves searching for specific information.\n\n## True/False/Not Given\nThis question type requires you to determine whether the information in the statement matches the text (TRUE), contradicts it (FALSE), or is not mentioned (NOT GIVEN).\n\n## Matching Headings\nMatch the correct heading to each paragraph by identifying the main idea.",
            'estimated_minutes' => 30,
            'order_index' => 1,
        ]);

        // PTE Exam
        $pte = Exam::create([
            'title' => 'PTE Academic',
            'slug' => 'pte-academic',
            'type' => 'language',
            'description' => 'PTE Academic English proficiency exam.',
            'auto_publish_ai' => true,
            'is_active' => true,
        ]);

        $pteReading = Subject::create([
            'exam_id' => $pte->id,
            'title' => 'Reading',
            'slug' => 'reading',
            'order_index' => 1,
        ]);

        Chapter::create([
            'subject_id' => $pteReading->id,
            'title' => 'Reading & Writing: Fill in the Blanks',
            'slug' => 'reading-writing-fill-blanks',
            'summary' => 'PTE reading and writing fill-in-the-blanks strategies.',
            'content_markdown' => "# Reading & Writing: Fill in the Blanks\n\n## Overview\nThis task type tests vocabulary and grammar in context. You are presented with a text with several gaps, and you must select the correct words from a drop-down list.\n\n## Strategy\n1. Read the entire text first to understand the context.\n2. Identify the grammatical structure around each gap.\n3. Consider collocations and word partnerships.\n4. Eliminate options that don't fit grammatically.",
            'estimated_minutes' => 20,
            'order_index' => 1,
        ]);
    }
}
