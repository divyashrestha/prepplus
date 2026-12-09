# UI_UX_WIREFRAMES.md — Screen Layouts & React Component Specs

## 1. Design Principles & Visual System

- **Clarity & Focus:** Distraction-free reading and exam-taking layouts with high contrast, generous whitespace, and clear visual hierarchy.
- **Responsive Architecture:** Desktop-first split-screen ergonomics for reading passages/vignettes, gracefully stacking vertically on mobile/tablet viewports.
- **Status & Semantic Colors:**
    - `Emerald`: Correct answers, published sets, completed chapters.
    - `Amber`: Flagged questions during an exam, `pending_review` / `draft` AI items.
    - `Rose`: Incorrect answers in post-exam review, countdown timer under 2 minutes.
    - `Slate / Indigo`: Primary navigation, active question selection, study CTAs.

---

## 2. Core Screens & Wireframe Blueprints

### Screen 1: Student Dashboard (`resources/js/Pages/Student/Dashboard.tsx`)

- **Top Summary Strip:**
    - Active Exam selector dropdown (e.g., _Pharmacy Registration_, _IELTS Academic_, _PTE Academic_).
    - 3 KPI cards: **Chapters Studied**, **Average Accuracy (%)**, and **Current Streak / Attempts**.
- **Featured Banner — "This Week's AI Challenge":**
    - Displays the latest `published` `WeeklySet` for the selected exam (`title`, `week_start_date`, question count, and **"Start Weekly Set"** CTA button).
- **Two-Column Lower Grid:**
    - **Left (65%): Subjects & Curriculum Progress** — Accordion/cards per `Subject` showing completion bar and quick links to chapters.
    - **Right (35%): Weak Areas & Recent Attempts** — Highlights chapters with accuracy below 70% with a direct **"Review Chapter"** or **"Retry Practice"** button.

---

### Screen 2: Chapter Study View (`resources/js/Pages/Student/ChapterShow.tsx`)

- **Top Breadcrumb & Action Bar:**
    - `Exam > Subject > Chapter Title`
    - Action buttons: **"Practice Chapter Bank ({count} Qs)"** and **"AI Weekly Questions ({count} Qs)"**.
- **Main Layout (2 Columns on Desktop):**
    - **Left Sidebar (`w-64`, sticky):** Auto-generated Table of Contents from Markdown `##` / `###` headings + sibling chapter switcher (`Previous Chapter` / `Next Chapter`).
    - **Main Reading Pane (`max-w-3xl`):** Clean typography (`prose` styling) rendering `content_markdown` (tables, callout boxes, dosage formulas, or grammar rules).
- **Bottom Footer Bar:**
    - **"Mark Chapter Complete & Start Practice"** CTA button.

---

### Screen 3: Adaptive Exam Player (`resources/js/Components/Exam/ExamPlayer.tsx`)

The exam player adapts automatically based on the active question's fields (`passage_or_context`, `media_url`, `question_type`):

- **Top Sticky Header:**
    - Test Title | Question Counter (`Question 4 of 20`) | Countdown Timer (`MM:SS`, turns amber/rose when low) | **"Submit Exam"** button (with confirmation modal if unanswered questions remain).
- **Main Stage (Adaptive Layout):**
    - **Mode A — Standard Centered Card (`max-w-3xl mx-auto`):** Used when `passage_or_context` is `null`. Displays optional `media_url` (diagram or `AudioPromptPlayer`), `prompt_text`, and interactive answer inputs.
    - **Mode B — Split-Screen Workspace (`grid-cols-1 lg:grid-cols-2 gap-6`):** Triggered automatically when `passage_or_context` is present (IELTS/PTE reading passages or Pharmacy clinical case vignettes).
        - _Left Pane (independently scrollable):_ Renders formatted `passage_or_context` with font-size toggle (`A-` / `A+`).
        - _Right Pane (independently scrollable):_ Renders `prompt_text`, answer inputs, and explanation block (in Review Mode).
- **Question Input Controls:**
    - `single_choice` / `true_false` / choice-based `passage_based`: Radio cards with keyboard shortcuts (`1–4` or `A–D`).
    - `multi_select`: Checkbox cards with explicit _"Select all that apply"_ badge.
    - `fill_blank`: Clean text input field with clear placeholder.
    - `audio_prompt`: Custom `AudioPromptPlayer.tsx` displaying play/pause, progress bar, and remaining plays badge (`"Plays remaining: 1 of 2"`) when `audio_max_plays` is set.
- **Bottom Navigation & Question Palette:**
    - `Previous` button, `Flag for Review` toggle button, and `Next` button.
    - Collapsible/sidebar **Question Palette Grid** (`1..N`) color-coded by state: `Unanswered` (neutral), `Answered` (indigo), `Flagged` (amber dot), `Current` (ring border).
- **Post-Submission Review Mode:**
    - Locks inputs, highlights selected vs. `correct_answer` in Emerald/Rose, and reveals the `explanation` callout card beneath every question.

---

### Screen 4: Admin / Reviewer AI Moderation Queue (`resources/js/Pages/Reviewer/WeeklySetReview.tsx`)

Designed for rapid clinical and editorial verification before publishing weekly AI sets:

- **Top Header Bar:**
    - `WeeklySet` title, target exam badge (`CLINICAL — APPROVAL REQUIRED` or `LANGUAGE`), progress counter (`8 of 10 Approved`), and **"Publish Approved Set"** bulk action button.
- **Split Review Workspace per Question:**
    - **Left Reference Drawer (Collapsible):** Displays the source `Chapter` excerpt (`content_markdown`) so the reviewer can fact-check drug dosages, interactions, or passage claims without leaving the screen.
    - **Right Question Editor Card:**
        - Displays `question_type`, `difficulty`, `passage_or_context`, `prompt_text`, `options`, `correct_answer`, and `explanation`.
        - **Inline Actions:**
            1. **Approve (`status = 'published'`)** — Single-click green check.
            2. **Edit Inline** — Opens inline form fields to tweak wording, options, or rationale and save.
            3. **Regenerate Item** — Dispatches a single-question AI regeneration request for that chapter while avoiding the rejected prompt.
            4. **Archive / Reject (`status = 'archived'`)** — Removes flawed items from the set.
