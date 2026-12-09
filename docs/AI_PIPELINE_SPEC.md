# AI_PIPELINE_SPEC.md — Automated Weekly AI Question Generator

## 1. Purpose & Execution Model

Every week, the portal automatically generates fresh practice questions from each active exam's chapters using an LLM configured for **Structured Outputs (strict JSON Schema)**.

All AI generation runs **asynchronously via Laravel Queues**—never inside synchronous HTTP web requests.

---

## 2. Scheduling & Command Interface

- **Console Command:** `php artisan exam:generate-weekly`
    - Optional flags:
        - `--exam={slug}`: Target a single exam (e.g., `pharmacy-registration`, `ielts-academic`).
        - `--chapter={id}`: Target a specific chapter.
        - `--count={n}`: Number of questions per chapter per week (default: `5`).
        - `--force`: Regenerate even if a `weekly_set` already exists for the current `week_start_date`.
- **Laravel Scheduler:** Configured in `routes/console.php` to run weekly (e.g., Sundays at `00:00` server time), dispatching `GenerateWeeklyExamSetJob` per active exam and batch of chapters.

---

## 3. Context Assembly & Anti-Duplication Strategy

For each target `Chapter`, `AiQuestionGeneratorService` assembles a grounded prompt from the database:

1. **Source Grounding (`chapter.content_markdown`):**
    - Provide the chapter title, summary, and full (or chunked/summarized if very long, e.g., capped around 6,000–8,000 words per batch) `content_markdown`.
    - Instruct the model to base every question, option, and explanation strictly on the provided chapter material and established domain facts—never invent external facts not supported by the text.

2. **Few-Shot Style Examples:**
    - Fetch up to **3 existing `published` manual questions** from the same `chapter` (or sibling chapters in the same `subject` if none exist) to match tone, difficulty, and option formatting.

3. **Deduplication History:**
    - Fetch the `prompt_text` (and `question_type`) of up to the **last 20 previously generated `ai_weekly` questions** for that `chapter`.
    - Include a clear **"Do Not Repeat"** section in the prompt listing those prior question stems/topics so weekly sets cover fresh subtopics, clinical angles, or reading inferences.

---

## 4. Exam-Type Prompt Rules

- **If `exam.type === 'clinical'` (e.g., Pharmacy):**
    - Generate realistic clinical scenarios, mechanism/interaction checks, contraindications, or dosage/monitoring questions grounded in the chapter.
    - Mix `single_choice`, `multi_select`, and `passage_based` (clinical vignette) items where appropriate.
    - **Mandatory Draft Status:** Force `status = 'draft'` on all created `questions` and `status = 'pending_review'` on the `weekly_set`, regardless of exam settings.

- **If `exam.type === 'language'` (e.g., IELTS / PTE):**
    - Generate reading comprehension passages with `TRUE` / `FALSE` / `NOT_GIVEN` or multiple-choice items, vocabulary/collocation in context, or `fill_blank` items derived from the chapter text.
    - Set `status = 'published'` if `exam.auto_publish_ai === true`; otherwise set `status = 'draft'`.

---

## 5. Strict JSON Output Schema

The LLM client must enforce a structured JSON schema matching this shape:

```json
{
    "type": "object",
    "additionalProperties": false,
    "required": ["questions"],
    "properties": {
        "questions": {
            "type": "array",
            "minItems": 1,
            "items": {
                "type": "object",
                "additionalProperties": false,
                "required": [
                    "question_type",
                    "passage_or_context",
                    "prompt_text",
                    "options",
                    "correct_answer",
                    "explanation",
                    "difficulty"
                ],
                "properties": {
                    "question_type": {
                        "type": "string",
                        "enum": [
                            "single_choice",
                            "multi_select",
                            "true_false",
                            "fill_blank",
                            "passage_based"
                        ]
                    },
                    "passage_or_context": {
                        "type": ["string", "null"]
                    },
                    "prompt_text": {
                        "type": "string",
                        "minLength": 10
                    },
                    "options": {
                        "type": ["array", "null"],
                        "items": {
                            "type": "object",
                            "additionalProperties": false,
                            "required": ["id", "text"],
                            "properties": {
                                "id": { "type": "string" },
                                "text": { "type": "string" }
                            }
                        }
                    },
                    "correct_answer": {
                        "type": "object",
                        "additionalProperties": false,
                        "required": [
                            "selected_ids",
                            "accepted_values",
                            "case_sensitive"
                        ],
                        "properties": {
                            "selected_ids": {
                                "type": ["array", "null"],
                                "items": { "type": "string" }
                            },
                            "accepted_values": {
                                "type": ["array", "null"],
                                "items": { "type": "string" }
                            },
                            "case_sensitive": {
                                "type": ["boolean", "null"]
                            }
                        }
                    },
                    "explanation": {
                        "type": "string",
                        "minLength": 15
                    },
                    "difficulty": {
                        "type": "string",
                        "enum": ["easy", "medium", "hard"]
                    }
                }
            }
        }
    }
}
```
