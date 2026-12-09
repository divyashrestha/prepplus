# DATABASE.md — PrepPlus Data Model & JSON Contracts

## 1. Entity Overview & Relationships

- `users` (standard auth + role via Spatie Permission)
- `exams` (`1 : N` -> `subjects`, `1 : N` -> `weekly_sets`)
- `subjects` (`1 : N` -> `chapters`)
- `chapters` (`1 : N` -> `chapter_topics`, `1 : N` -> `questions`, `1 : N` -> `user_attempts`)
- `chapter_topics` (`1 : N` -> `questions`)
- `weekly_sets` (`1 : N` -> `questions`, `1 : N` -> `user_attempts`)
- `questions` (belongs to `chapter`, optional `chapter_topic`, optional `weekly_set`)
- `user_attempts` (belongs to `user`, optional `chapter`, optional `weekly_set`)

---

## 2. Table Definitions

### `exams`

| Column            | Type                       | Constraints / Notes                                                   |
| :---------------- | :------------------------- | :-------------------------------------------------------------------- |
| `id`              | `bigint unsigned`          | PK, auto-increment                                                    |
| `title`           | `string`                   | e.g., `"Pharmacy Registration"`, `"IELTS Academic"`, `"PTE Academic"` |
| `slug`            | `string`                   | Unique index (`pharmacy`, `ielts-academic`, `pte-academic`)           |
| `type`            | `string`                   | `'clinical'` or `'language'`                                          |
| `description`     | `text`                     | Nullable                                                              |
| `auto_publish_ai` | `boolean`                  | Default `false` (enforced `false` for `'clinical'` exams)             |
| `is_active`       | `boolean`                  | Default `true`                                                        |
| `timestamps`      | `created_at`, `updated_at` |                                                                       |

### `subjects`

| Column        | Type                       | Constraints / Notes                                |
| :------------ | :------------------------- | :------------------------------------------------- |
| `id`          | `bigint unsigned`          | PK, auto-increment                                 |
| `exam_id`     | `foreignId`                | FK -> `exams.id`, `cascadeOnDelete`                |
| `title`       | `string`                   | e.g., `"Pharmacology"`, `"Reading"`, `"Listening"` |
| `slug`        | `string`                   | Unique within `exam_id`                            |
| `order_index` | `unsignedInteger`          | Default `0`                                        |
| `timestamps`  | `created_at`, `updated_at` |                                                    |

### `chapters`

| Column              | Type                       | Constraints / Notes                                  |
| :------------------ | :------------------------- | :--------------------------------------------------- |
| `id`                | `bigint unsigned`          | PK, auto-increment                                   |
| `subject_id`        | `foreignId`                | FK -> `subjects.id`, `cascadeOnDelete`               |
| `title`             | `string`                   | Chapter heading (e.g., `"Antihypertensive Therapy"`) |
| `slug`              | `string`                   | Unique within `subject_id`                           |
| `summary`           | `text`                     | Nullable short chapter overview                      |
| `content_markdown`  | `longText`                 | Nullable chapter introduction or compiled notes      |
| `estimated_minutes` | `unsignedSmallInteger`     | Nullable estimated study duration (e.g., `25`)       |
| `order_index`       | `unsignedInteger`          | Default `0`                                          |
| `timestamps`        | `created_at`, `updated_at` |                                                      |

### `chapter_topics`

| Column             | Type                       | Constraints / Notes                                                    |
| :----------------- | :------------------------- | :--------------------------------------------------------------------- |
| `id`               | `bigint unsigned`          | PK, auto-increment                                                     |
| `chapter_id`       | `foreignId`                | FK -> `chapters.id`, `cascadeOnDelete`                                 |
| `title`            | `string`                   | Topic heading (e.g., `"ACE Inhibitors vs. ARBs"`)                      |
| `slug`             | `string`                   | Unique within `chapter_id`                                             |
| `summary`          | `text`                     | Nullable short key takeaway                                            |
| `content_markdown` | `longText`                 | Primary topic study content + source context for PrepPlus AI generator |
| `order_index`      | `unsignedInteger`          | Default `0`                                                            |
| `is_published`     | `boolean`                  | Default `true`                                                         |
| `timestamps`       | `created_at`, `updated_at` |                                                                        |

### `weekly_sets`

| Column            | Type                       | Constraints / Notes                                      |
| :---------------- | :------------------------- | :------------------------------------------------------- |
| `id`              | `bigint unsigned`          | PK, auto-increment                                       |
| `exam_id`         | `foreignId`                | FK -> `exams.id`, `cascadeOnDelete`                      |
| `title`           | `string`                   | e.g., `"PrepPlus Weekly Challenge — Week of 2026-12-07"` |
| `week_start_date` | `date`                     | Indexed                                                  |
| `status`          | `string`                   | `'pending_review'` or `'published'`                      |
| `generated_at`    | `timestamp`                | Nullable                                                 |
| `timestamps`      | `created_at`, `updated_at` |                                                          |

### `questions`

| Column               | Type                       | Constraints / Notes                                                                                      |
| :------------------- | :------------------------- | :------------------------------------------------------------------------------------------------------- |
| `id`                 | `bigint unsigned`          | PK, auto-increment                                                                                       |
| `chapter_id`         | `foreignId`                | FK -> `chapters.id`, `cascadeOnDelete`                                                                   |
| `chapter_topic_id`   | `foreignId`                | Nullable FK -> `chapter_topics.id`, `nullOnDelete`                                                       |
| `weekly_set_id`      | `foreignId`                | Nullable FK -> `weekly_sets.id`, `nullOnDelete`                                                          |
| `source`             | `string`                   | `'manual'` or `'ai_weekly'`                                                                              |
| `question_type`      | `string`                   | `'single_choice'`, `'multi_select'`, `'true_false'`, `'fill_blank'`, `'passage_based'`, `'audio_prompt'` |
| `passage_or_context` | `longText`                 | Nullable clinical vignette or reading passage                                                            |
| `media_url`          | `string`                   | Nullable URL/path for diagram or audio file                                                              |
| `audio_max_plays`    | `unsignedTinyInteger`      | Nullable (e.g., `1` or `2` for listening items; `null` = unlimited)                                      |
| `prompt_text`        | `text`                     | Question stem                                                                                            |
| `options`            | `json`                     | Nullable array of option objects (see JSON contract below)                                               |
| `correct_answer`     | `json`                     | Answer payload (see JSON contract below)                                                                 |
| `explanation`        | `longText`                 | Rationale / solution walkthrough                                                                         |
| `difficulty`         | `string`                   | `'easy'`, `'medium'`, or `'hard'` (default `'medium'`)                                                   |
| `status`             | `string`                   | `'draft'`, `'published'`, or `'archived'`                                                                |
| `timestamps`         | `created_at`, `updated_at` |                                                                                                          |

### `user_attempts`

| Column             | Type                       | Constraints / Notes                             |
| :----------------- | :------------------------- | :---------------------------------------------- |
| `id`               | `bigint unsigned`          | PK, auto-increment                              |
| `user_id`          | `foreignId`                | FK -> `users.id`, `cascadeOnDelete`             |
| `exam_id`          | `foreignId`                | FK -> `exams.id`, `cascadeOnDelete`             |
| `chapter_id`       | `foreignId`                | Nullable FK -> `chapters.id`, `nullOnDelete`    |
| `weekly_set_id`    | `foreignId`                | Nullable FK -> `weekly_sets.id`, `nullOnDelete` |
| `score`            | `decimal(5,2)`             | Percentage score (`0.00` to `100.00`)           |
| `correct_count`    | `unsignedInteger`          | Default `0`                                     |
| `total_questions`  | `unsignedInteger`          | Default `0`                                     |
| `duration_seconds` | `unsignedInteger`          | Nullable elapsed time                           |
| `answers_payload`  | `json`                     | User responses per question ID                  |
| `completed_at`     | `timestamp`                | Nullable                                        |
| `timestamps`       | `created_at`, `updated_at` |                                                 |

---

## 3. Recommended Indexes & Composite Constraints

- `subjects`: `unique(['exam_id', 'slug'])`, `index(['exam_id', 'order_index'])`
- `chapters`: `unique(['subject_id', 'slug'])`, `index(['subject_id', 'order_index'])`
- `chapter_topics`: `unique(['chapter_id', 'slug'])`, `index(['chapter_id', 'order_index'])`
- `questions`: `index(['chapter_id', 'status'])`, `index(['chapter_topic_id', 'source'])`, `index(['weekly_set_id', 'status'])`
- `user_attempts`: `index(['user_id', 'exam_id', 'completed_at'])`

---

## 4. Canonical JSON Column Contracts

### `options` (for `single_choice`, `multi_select`, `true_false`, `passage_based`, `audio_prompt` when choice-based)

```json
[
    { "id": "A", "text": "First option text" },
    { "id": "B", "text": "Second option text" },
    { "id": "C", "text": "Third option text" },
    { "id": "D", "text": "Fourth option text" }
]
```
