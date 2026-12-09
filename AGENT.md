# CLAUDE.md — PrepPlus Project Constitution & Engineering Guidelines

## 1. Project Overview

**PrepPlus** is a multi-domain **Exam Preparation Portal** supporting clinical licensure exams (e.g., **Pharmacy**) and English language proficiency exams (e.g., **IELTS**, **PTE**).
Core capabilities:

- Structured hierarchical curriculum: `Exam` -> `Subject` -> `Chapter` (stored as clean Markdown).
- Multi-modal Question Bank supporting manual creation and automated weekly AI question generation derived directly from chapter text.
- Adaptive React Exam Player supporting standard MCQs, multi-select clinical vignettes, split-screen reading passages, and timed audio prompts.
- Human-in-the-loop moderation queue for reviewing AI-generated clinical questions before publication.

---

## 2. Tech Stack & Environment

- **Application Name:** `PrepPlus` (`APP_NAME="PrepPlus"`)
- **Backend:** PHP 8.3+, Laravel 13, Laravel default auth, Spatie Laravel Permission (RBAC)
- **Frontend:** React 19, TypeScript (Strict Mode), Inertia.js v2, Tailwind CSS v4, Lucide React
- **Database & Queue:** Sqlite for developement and MySQL for staging and production, Laravel Scheduler
- **Build & Tooling:** Vite, pnpm, Pest PHP (Backend Testing)

---

## 3. Essential CLI Commands

Use these exact commands when scaffolding, verifying, or debugging **PrepPlus**:

- **Start Dev Servers:** `laravel dev`
- **Run Migrations & Seed:** `laravel migrate:fresh --seed`
- **Run Backend Tests:** `laravel test`
- **Typecheck & Frontend Build:** `npm run build` (runs `tsc` + `vite build`)
- **Trigger Weekly AI Generator Manually:** `laravel prepplus:generate-weekly --exam={slug}`

---

## 4. Architecture & Directory Conventions

Follow a strict separation of concerns. Keep controllers thin and push business logic into dedicated Service classes.

- `app/Models/` — Eloquent models with explicit `$fillable`, `casts()`, and return-typed relationship methods.
- `app/Http/Controllers/` — Thin Inertia controllers returning `Inertia::render(...)` or redirects.
- `app/Http/Requests/` — Dedicated FormRequest classes for all input validation.
- `app/Services/Ai/` — AI prompt construction, LLM client integration, structured JSON schema validation, and deduplication logic (`AiQuestionGeneratorService`).
- `app/Services/Exam/` — Scoring engines (including partial/all-or-nothing multi-select logic) and weak-chapter analytics (`ExamScoringService`, `StudentAnalyticsService`).
- `app/Jobs/` — Asynchronous queued jobs (`GenerateWeeklyExamSetJob`).
- `resources/js/Pages/` — Inertia page components grouped by role (`Student/`, `Admin/`, `Reviewer/`).
- `resources/js/Components/Exam/` — Reusable PrepPlus exam UI (`ExamPlayer.tsx`, `SplitScreenPassage.tsx`, `AudioPromptPlayer.tsx`, `QuestionPalette.tsx`).
- `resources/js/types/` — Shared TypeScript interfaces (`exam.ts`, `user.ts`).

---

## 5. Hard Guardrails & Domain Rules

1. **Clinical Safety Rule (CRITICAL):** Never auto-publish AI-generated questions for exams where `type === 'clinical'` (e.g., Pharmacy). All AI-generated clinical questions and weekly sets MUST default to `status = 'draft'` / `'pending_review'` until explicitly approved by a `reviewer` or `admin`.
2. **Type Parity:** Whenever a database migration or Eloquent resource changes, immediately update the corresponding TypeScript interface in `resources/js/types/exam.ts`.
3. **Structured AI Outputs Only:** Never parse raw conversational text from an LLM. Always enforce strict JSON Schema / Structured Outputs at the API level and validate the payload before saving to the database.
4. **No Synchronous AI Calls in HTTP Requests:** All AI generation (weekly batch jobs or single-question regeneration) must run via queued jobs or dedicated async endpoints with proper timeout/retry handling.
5. **Security & Secrets:** Never hardcode API keys or commit `.env` files. Read LLM credentials exclusively via `config('services.ai.*')`.
6. **Verification Before Completion:** Before marking any task complete, run `php artisan test` and `pnpm run build` to ensure zero TypeScript or PHP errors.

---

## 6. Reference Documentation

Before implementing features, consult the detailed specifications in `/docs`:

- `docs/PRD.md` — PrepPlus user roles, exam-specific mechanics, and MVP scope.
- `docs/DATABASE_SCHEMA.md` — Exact table definitions, JSON column contracts, and seed data formats.
- `docs/AI_PIPELINE_SPEC.md` — Weekly scheduler, RAG context assembly, deduplication, and JSON output schema.
- `docs/UI_UX_WIREFRAMES.md` — Screen layouts and React component behavior.
