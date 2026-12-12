import { useState, useMemo } from 'react';
import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Flag, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Question } from '@/types/exam';

interface ExamResultPageProps {
    attempt: any;
    questions: Question[];
}

export default function ExamResultPage({ attempt, questions }: ExamResultPageProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const currentQuestion = questions[currentIndex];
    const userAnswer = attempt.answers_payload?.[currentQuestion.id];
    const isCorrect = checkAnswer(currentQuestion, userAnswer);

    const stats = useMemo(() => ({
        correct: attempt.correct_count,
        total: attempt.total_questions,
        score: attempt.score,
        duration: formatDuration(attempt.duration_seconds),
    }), [attempt]);

    return (
        <>
            <Head title={`Results - ${attempt.exam?.title ?? 'Exam'}`} />
            <div className="flex h-full flex-col">
                {/* Header */}
                <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 py-3">
                    <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" size="icon" onClick={() => window.history.back()}>
                                <ArrowLeft size={20} />
                            </Button>
                            <h1 className="text-lg font-semibold truncate">{attempt.exam?.title ?? 'Exam Results'}</h1>
                        </div>

                        <div className="flex items-center gap-4">
                            <Badge variant={stats.score >= 70 ? 'default' : 'destructive'}>
                                {stats.score}%
                            </Badge>
                            <Badge variant="secondary">{stats.correct}/{stats.total}</Badge>
                            <Badge variant="outline">{stats.duration}</Badge>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 overflow-auto p-4">
                    {currentQuestion.passage_or_context ? (
                        /* Split-screen mode */
                        <div className="grid gap-4 lg:grid-cols-12 h-[calc(100vh-200px)]">
                            <div className="lg:col-span-6">
                                <div className="bg-card border rounded-lg h-full flex flex-col">
                                    <div className="border-b px-4 py-2 flex items-center justify-between">
                                        <span className="font-medium">Passage / Context</span>
                                    </div>
                                    <div className="flex-1 overflow-auto p-4">
                                        <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: currentQuestion.passage_or_context }} />
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-6">
                                <div className="bg-card border rounded-lg h-full flex flex-col">
                                    <div className="border-b px-4 py-3">
                                        <h3 className="text-lg font-medium">{currentQuestion.prompt_text}</h3>
                                    </div>
                                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                        {renderQuestionReview(currentQuestion, userAnswer, isCorrect)}
                                    </div>

                                    <div className="border-t p-4 bg-muted/50">
                                        <h4 className="font-medium mb-2">Explanation</h4>
                                        <p className="prose prose-sm">{currentQuestion.explanation}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* Standard mode */
                        <div className="max-w-3xl mx-auto">
                            <div className="bg-card border rounded-lg">
                                {currentQuestion.media_url && (
                                    <div className="aspect-video bg-muted overflow-hidden">
                                        <img src={currentQuestion.media_url} alt="Question diagram" className="w-full h-full object-cover" />
                                    </div>
                                )}
                                <div className="p-4 space-y-6">
                                    <h3 className="text-xl font-medium">{currentQuestion.prompt_text}</h3>
                                    {renderQuestionReview(currentQuestion, userAnswer, isCorrect)}
                                </div>

                                <div className="border-t p-4 bg-muted/50">
                                    <h4 className="font-medium mb-2">Explanation</h4>
                                    <p className="prose prose-sm">{currentQuestion.explanation}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Question Palette */}
                    <div className="mt-6">
                        <div className="bg-card border rounded-lg">
                            <div className="border-b px-4 py-3 flex items-center justify-between">
                                <h3 className="font-medium">Question Palette</h3>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <span className="w-3 h-3 rounded border border-emerald-500 bg-emerald-500/20" />
                                        <span>Correct</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="w-3 h-3 rounded border border-rose-500 bg-rose-500/20" />
                                        <span>Incorrect</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="w-3 h-3 rounded border border-amber-500 bg-amber-500/20" />
                                        <span>Flagged</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="w-3 h-3 rounded border border-muted-foreground/50 bg-muted" />
                                        <span>Unanswered</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="w-3 h-3 rounded border border-primary bg-primary/20" />
                                        <span>Current</span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4">
                                <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-2">
                                    {questions.map((q, idx) => {
                                        const userAnswer = attempt.answers_payload?.[q.id];
                                        const isCorrect = checkAnswer(q, attempt.answers_payload?.[q.id]);
                                        const status = userAnswer ? (isCorrect ? 'correct' : 'incorrect') : 'unanswered';

                                        return (
                                            <button
                                                key={q.id}
                                                onClick={() => setCurrentIndex(idx)}
                                                className={cn(
                                                    'h-10 w-10 text-sm rounded-lg border transition-colors',
                                                    idx === currentIndex ? 'ring-2 ring-primary ring-offset-2 bg-primary text-primary-foreground' :
                                                    status === 'correct' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500' :
                                                    status === 'incorrect' ? 'border-rose-500 bg-rose-500/10 text-rose-500' :
                                                    'border-muted-foreground/20 hover:border-primary/50'
                                                )}
                                            >
                                                <span className="flex items-center justify-center gap-1">
                                                    {idx + 1}
                                                    {attempt.flagged_questions?.includes(q.id) && <Flag size={10} className="text-amber-500" />}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Navigation */}
                <div className="sticky bottom-0 z-10 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 py-3">
                    <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
                        <Button variant="outline" onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))} disabled={currentIndex === 0}>
                            <ChevronLeft size={18} className="mr-2" />
                            Previous
                        </Button>

                        <Button variant="outline" onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))} disabled={currentIndex === questions.length - 1}>
                            Next
                            <ChevronRight size={18} className="ml-2" />
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}

function renderQuestionReview(question: any, userAnswer: any, isCorrect: boolean) {
    const correctAnswer = question.correct_answer;

    const optionElements = question.options?.map((opt: any) => (
        <div key={opt.id} className={cn(
            'flex items-center gap-3 p-3 rounded-lg border',
            isCorrect && correctAnswer.selected_ids?.includes(opt.id) ? 'border-emerald-500 bg-emerald-50' :
            !isCorrect && userAnswer?.includes?.(opt.id) && !correctAnswer.selected_ids?.includes(opt.id) ? 'border-rose-500 bg-rose-50' :
            'border-muted bg-muted/50'
        )}>
            <span className="w-6 h-6 flex items-center justify-center rounded-full border text-sm font-medium">
                {isCorrect && correctAnswer.selected_ids?.includes(opt.id) ? (
                    <span className="text-emerald-600">Check</span>
                ) : !isCorrect && userAnswer?.includes?.(opt.id) && !correctAnswer.selected_ids?.includes(opt.id) ? (
                    <span className="text-rose-600">X</span>
                ) : (
                    opt.id
                )}
            </span>
            <span>{opt.text}</span>
            {isCorrect && correctAnswer.selected_ids?.includes(opt.id) && <span className="ml-auto text-emerald-600">Correct answer</span>}
            {!isCorrect && userAnswer?.includes?.(opt.id) && !correctAnswer.selected_ids?.includes(opt.id) && <span className="ml-auto text-rose-600">Your answer</span>}
        </div>
    ));

    const _fillBlankElement = question.question_type === 'fill_blank' ? (
        <div className={cn(
            'p-3 rounded-lg border',
            userAnswer ? (isCorrect ? 'border-emerald-500 bg-emerald-50' : 'border-rose-500 bg-rose-50') : 'border-muted bg-muted/50'
        )}>
            <p className="font-medium mb-1">Your answer:</p>
            <p>{userAnswer || 'No answer provided'}</p>
            {correctAnswer.accepted_values && (
                <p className="text-sm text-muted-foreground mt-1">
                    Accepted: {correctAnswer.accepted_values.join(', ')}
                </p>
            )}
        </div>
    ) : null;

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2">
                <span className={cn(
                    'px-2 py-1 rounded text-sm font-medium',
                    userAnswer ? (isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800') : 'bg-muted text-muted-foreground'
                )}>
                    {userAnswer ? (isCorrect ? 'Check Correct' : 'X Incorrect') : 'Unanswered'}
                </span>
                {question.difficulty && (
                    <Badge variant="secondary" className="ml-2 capitalize">{question.difficulty}</Badge>
                )}
            </div>

            <div className={cn(
                'p-4 rounded-lg border',
                userAnswer ? (isCorrect ? 'border-emerald-500 bg-emerald-50' : 'border-rose-500 bg-rose-50') : 'border-muted bg-muted/50'
            )}>
                <div className="space-y-3">
                    {optionElements}
                    {question.question_type === 'fill_blank' && (
                        <div className={cn(
                            'p-3 rounded-lg border',
                            userAnswer ? (isCorrect ? 'border-emerald-500 bg-emerald-50' : 'border-rose-500 bg-rose-50') : 'border-muted bg-muted/50'
                        )}>
                            <p className="font-medium mb-1">Your answer:</p>
                            <p>{userAnswer || 'No answer provided'}</p>
                            {correctAnswer.accepted_values && (
                                <p className="text-sm text-muted-foreground mt-1">
                                    Accepted: {correctAnswer.accepted_values.join(', ')}
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div className="bg-muted/50 p-4 rounded-lg">
                <div className="font-medium mb-2">Explanation</div>
                <div className="prose prose-sm">{question.explanation}</div>
            </div>
        </div>
    );
}

function checkAnswer(question: any, userAnswer: any): boolean {
    if (!userAnswer) return false;
    const correct = question.correct_answer;

    switch (question.question_type) {
        case 'single_choice':
        case 'true_false':
            const correctIds = correct.selected_ids || [];
            const userIds = Array.isArray(userAnswer) ? userAnswer : [userAnswer];
            return correctIds.length === userIds.length && correctIds.every((id: string) => userIds.includes(id));
        case 'multi_select':
            const correctMulti = correct.selected_ids || [];
            const userMulti = Array.isArray(userAnswer) ? userAnswer : [];
            return correctMulti.length === userMulti.length && correctMulti.every((id: string) => userMulti.includes(id));
        case 'fill_blank':
            const accepted = correct.accepted_values || [];
            const caseSensitive = correct.case_sensitive ?? false;
            const userStr = String(userAnswer).trim();
            return accepted.some((val: string) => caseSensitive ? val === userStr : val.toLowerCase() === userStr.toLowerCase());
        default:
            return false;
    }
}

function formatDuration(seconds: number | null): string {
    if (!seconds) return 'N/A';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function cn(...classes: (string | boolean | undefined | Record<string, boolean>)[]): string {
    return classes
        .filter(Boolean)
        .map((c) => (typeof c === 'object' ? Object.keys(c).filter((k) => c[k]).join(' ') : String(c)))
        .join(' ');
}