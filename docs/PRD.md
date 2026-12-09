# PRD.md — PrepPlus Product Requirements Document

## 1. Vision & Purpose

**PrepPlus** is a unified, multi-domain **Exam Preparation Portal** where learners study structured curriculum chapters and practice with both curated question banks and fresh **weekly AI-generated question sets** derived directly from each chapter's content.

The initial target domains on PrepPlus are:

- **Clinical & Healthcare Exams:** e.g., **Pharmacy Registration / Licensing** (pharmacology, therapeutics, drug interactions, dosage calculations, clinical safety).
- **Language Proficiency Exams:** e.g., **IELTS Academic / General** and **PTE Academic** (reading comprehension, listening prompts, vocabulary/grammar, academic writing prompts).
- Later on we might add more module

---

## 2. User Roles & Permissions

PrepPlus uses role-based access control (`student`, `reviewer` also called as `staff` which could ba any people on the organization, `admin` as the organization level, `super-admin` has every access):

1. **Student (`student`)**
    - Browse active PrepPlus exams, subjects/modules, and chapters.
    - Read chapter study materials (Markdown + embedded diagrams/tables).
    - Practice chapter-specific question banks and take **PrepPlus Weekly AI Challenge Sets**.
    - View post-attempt rationales/explanations, score history, and weak-chapter recommendations.

2. **Subject Expert / Reviewer / staff (`reviewer`/`staff`)**
    - Inspect AI-generated `draft` questions and `pending_review` weekly sets (especially for clinical exams like Pharmacy).
    - Edit question text, options, correct answers, or rationales; regenerate individual items; or approve/publish questions so students can access them.

3. **Organization (`admin`)**
    - Create, edit, and archive exams, subjects, chapters, and manual questions.
    - Configure exam settings (e.g., `auto_publish_ai` toggle, weekly generation schedule/status).
    - Trigger or monitor weekly AI question generation jobs (`prepplus:generate-weekly`) and manage user roles.
4. **Super Admin (`super-admin`)**
    - Have all the above access and can also manage the organization

---

## 3. Domain-Specific Exam Requirements

### A. Clinical Exams (e.g., Pharmacy)

- **Question Formats:** Single-choice MCQs, multi-select ("select all that apply"), clinical case vignettes (`passage_or_context`), image based question with MCQ, and dosage/lab scenarios.
- **Scoring & Feedback:** Clear indication of multi-select scoring rules (strict all-or-nothing vs. partial credit configurable per test/question), plus detailed clinical rationales explaining why distractors are incorrect.
- **Moderation Requirement:** AI-generated clinical questions **must** enter as `draft` and undergo reviewer/admin approval prior to student visibility.

### B. Language Proficiency Exams (e.g., IELTS & PTE)

- **Question Formats:** Passage-based comprehension (`True / False / Not Given` or `Yes / No / Not Given` style choices, multiple choice, fill-in-the-blank) and audio-prompted questions (`audio_prompt` with an audio player).
- **Split-Screen Reading Layout:** When a question includes `passage_or_context`, display the passage on the left and question controls on the right on desktop viewports, with independent scrolling.
- **Audio Playback Controls:** Provide standard play/pause, progress scrubber, and optional play-count limits (e.g., max 1 or 2 plays per item) to simulate real exam conditions.

---

## 4. Core User Journeys

1. **Chapter Study to Practice:** Student opens `PrepPlus -> Pharmacy -> Pharmacology -> Beta-Blockers`, reads the chapter notes, and clicks **"Practice Chapter Questions"** or **"This Week's AI Set"**.
2. **Timed / Untimed Exam Attempt:** Student answers questions using the PrepPlus Exam Player, flags items for review via the question palette, submits the attempt, and reviews detailed explanations per question.
3. **Automated Weekly AI Generation:** Every week, a scheduled background job reads chapter content and existing questions, generates fresh non-duplicate questions via structured AI output, and creates a new weekly set.
4. **Admin / Reviewer Moderation:** Reviewer opens the PrepPlus Weekly AI Set queue, verifies accuracy against the chapter text, edits or regenerates weak questions, and publishes the set.

---

## 5. Scope: MVP (v1) vs. Future Phases

### In Scope for PrepPlus MVP (v1)

- Authentication, roles (`student`, `reviewer`, `admin`), and basic user profile.
- `Exam -> Subject -> Chapter -> Question` management (Admin CRUD + Markdown chapter rendering).
- Manual + AI-generated questions (`single_choice`, `multi_select`, `true_false`, `fill_blank`, `passage_based`, `audio_prompt`).
- Weekly scheduled AI generation job + deduplication against recent AI questions + Admin/Reviewer approval queue.
- Adaptive Exam Player (split-screen passage support, audio player, timer, question navigator, review mode with explanations) and basic student progress/weak-chapter summary.

### Out of Scope for PrepPlus MVP (Phase 2+)

- Payment gateways, subscriptions, and coupon codes.
- Automated AI grading/scoring of open-ended essays or speaking recordings.
- Native mobile apps (iOS/Android) or offline desktop sync.
- Multi-tenant white-label storefronts or custom domains.
