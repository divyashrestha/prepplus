export interface Exam {
    id: number;
    title: string;
    slug: string;
    type: 'clinical' | 'language';
    description: string | null;
    auto_publish_ai: boolean;
    is_active: boolean;
    subjects: Subject[];
    subjects_count: number;
    created_at: string;
    updated_at: string;
}

export interface Subject {
    id: number;
    exam_id: number;
    exam?: Exam;
    title: string;
    slug: string;
    order_index: number;
    chapters: Chapter[];
    chapters_count: number;
    created_at: string;
    updated_at: string;
}

export interface Chapter {
    id: number;
    subject_id: number;
    subject?: Subject;
    title: string;
    slug: string;
    summary: string | null;
    content_markdown: string | null;
    estimated_minutes: number | null;
    order_index: number;
    questions_count: number;
    prevChapter?: Chapter | null;
    nextChapter?: Chapter | null;
    weekly_sets?: WeeklySet[];
    created_at: string;
    updated_at: string;
}

export interface ChapterTopic {
    id: number;
    chapter_id: number;
    title: string;
    slug: string;
    summary: string | null;
    content_markdown: string | null;
    order_index: number;
    is_published: boolean;
    created_at: string;
    updated_at: string;
}

export interface WeeklySet {
    id: number;
    exam_id: number;
    exam?: Exam;
    title: string;
    week_start_date: string;
    status: 'pending_review' | 'published';
    generated_at: string | null;
    questions: Question[];
    questions_count: number;
    created_at: string;
    updated_at: string;
}

export interface QuestionOption {
    id: string;
    text: string;
}

export interface QuestionCorrectAnswer {
    selected_ids: string[] | null;
    accepted_values: string[] | null;
    case_sensitive: boolean | null;
}

export interface Question {
    id: number;
    chapter_id: number;
    chapter_topic_id: number | null;
    weekly_set_id: number | null;
    source: 'manual' | 'ai_weekly';
    question_type:
        | 'single_choice'
        | 'multi_select'
        | 'true_false'
        | 'fill_blank'
        | 'passage_based'
        | 'audio_prompt';
    passage_or_context: string | null;
    media_url: string | null;
    audio_max_plays: number | null;
    prompt_text: string;
    options: QuestionOption[] | null;
    correct_answer: QuestionCorrectAnswer;
    explanation: string;
    difficulty: 'easy' | 'medium' | 'hard';
    status: 'draft' | 'published' | 'archived';
    chapter?: Chapter;
    created_at: string;
    updated_at: string;
}

export interface UserAttempt {
    id: number;
    user_id: number;
    exam_id: number;
    chapter_id: number | null;
    weekly_set_id: number | null;
    score: string;
    correct_count: number;
    total_questions: number;
    duration_seconds: number | null;
    answers_payload: Record<string, unknown>;
    completed_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface ExamWithSubjects extends Exam {
    subjects: Subject[];
}

export interface SubjectWithChapters extends Subject {
    chapters: Chapter[];
}

export interface ChapterWithTopics extends Chapter {
    topics: ChapterTopic[];
}

export interface WeeklySetWithQuestions extends WeeklySet {
    questions: Question[];
}
