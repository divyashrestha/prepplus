import { useState, useEffect, useCallback, useRef } from 'react';
import { useForm } from '@inertiajs/react';
import { route } from '@/utils/route';
import {
    ChevronLeft,
    ChevronRight,
    Timer,
    AlertCircle,
    CheckCircle,
    XCircle,
    Layout,
    Flag as FlagIcon,
    Volume2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Chapter, Question, WeeklySet } from '@/types/exam';

interface ExamPlayerProps {
    title: string;
    questions: Question[];
    chapter: Chapter | null;
    weeklySet: WeeklySet | null;
    timeLimit?: number | null;
    onSubmit: (data: Record<string, any>) => void;
    onSaveProgress?: (data: Record<string, any>) => void;
}

export default function ExamPlayer({
    title,
    questions,
    chapter,
    weeklySet,
    timeLimit,
}: ExamPlayerProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [flagged, setFlagged] = useState<Set<number>>(new Set());
    const [answers, setAnswers] = useState<Record<string, any>>({});
    const [timeRemaining, setTimeRemaining] = useState(timeLimit ?? 0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
    const [reviewMode, setReviewMode] = useState(false);
    const [attemptResult, setAttemptResult] = useState<any>(null);

    const currentQuestion = questions[currentIndex];

    const { _data, setData, post } = useForm({
        exam_id: weeklySet?.exam_id ?? chapter?.subject?.exam_id,
        chapter_id: chapter?.id ?? null,
        weekly_set_id: weeklySet?.id ?? null,
        answers: {},
        duration_seconds: 0,
    });

    // Timer logic
    useEffect(() => {
        if (!timeLimit || reviewMode || isSubmitting) return;

        const interval = setInterval(() => {
            setTimeRemaining((prev) => {
                if (prev <= 1) {
                    handleTimeUp();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [timeLimit, reviewMode, isSubmitting]);

    // Sync answers with form
    useEffect(() => {
        setData('answers', answers);
    }, [answers, setData]);

    const handleTimeUp = useCallback(() => {
        setIsSubmitting(true);
        handleSubmit();
    }, []);

    const handleAnswerChange = (questionId: number, value: any) => {
        setAnswers((prev) => ({ ...prev, [questionId]: value }));
        if (onSaveProgress) {
            onSaveProgress({ ...answers, [questionId]: value });
        }
    };

    const handleSubmit = () => {
        setIsSubmitting(true);
        post(route('student.exams.submit'), {
            onSuccess: (page) => {
                if (page.props.attempt) {
                    setAttemptResult(page.props.attempt);
                    setReviewMode(true);
                }
            },
            onError: (_errors) => {
                setIsSubmitting(false);
            },
            onFinish: () => setIsSubmitting(false),
        });
    };

    const goToQuestion = (index: number) => {
        if (index >= 0 && index < questions.length) {
            setCurrentIndex(index);
        }
    };

    const toggleFlag = (questionId: number) => {
        setFlagged((prev) => {
            const next = new Set(prev);
            if (next.has(questionId)) {
                next.delete(questionId);
            } else {
                next.add(questionId);
            }
            return next;
        });
    };

    const unansweredCount = questions.filter(
        (q) =>
            !answers[q.id] ||
            (Array.isArray(answers[q.id]) && answers[q.id].length === 0) ||
            (typeof answers[q.id] === 'string' && answers[q.id].trim() === ''),
    ).length;

    const isLastQuestion = currentIndex === questions.length - 1;

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const renderQuestionInput = (question: Question) => {
        const answer = answers[question.id];
        const isReview = reviewMode && attemptResult;
        const correctAnswer = question.correct_answer;
        const userAnswer = attemptResult?.answers_payload?.[question.id];

        const isCorrect = isReview ? checkAnswer(question, userAnswer) : false;

        switch (question.question_type) {
            case 'single_choice':
            case 'true_false':
                return (
                    <RadioGroup
                        value={isReview ? userAnswer?.[0] : (answer?.[0] ?? '')}
                        onValueChange={(val) =>
                            !isReview && handleAnswerChange(question.id, [val])
                        }
                        disabled={isReview}
                        className="space-y-3"
                    >
                        {question.options?.map((opt: any) => (
                            <div
                                key={opt.id}
                                className="flex items-center space-x-3"
                            >
                                <RadioGroupItem
                                    value={opt.id}
                                    className={cn(
                                        isReview &&
                                            isCorrect &&
                                            opt.id ===
                                                correctAnswer.selected_ids?.[0]
                                            ? 'border-emerald-500 data-[state=checked]:bg-emerald-500/10'
                                            : isReview &&
                                                !isCorrect &&
                                                opt.id === userAnswer?.[0]
                                              ? 'border-rose-500 data-[state=checked]:bg-rose-500/10'
                                              : '',
                                    )}
                                />
                                <Label htmlFor={opt.id}>{opt.text}</Label>
                                {isReview &&
                                    opt.id ===
                                        correctAnswer.selected_ids?.[0] && (
                                        <CheckCircle
                                            className="ml-auto text-emerald-500"
                                            size={18}
                                        />
                                    )}
                                {isReview &&
                                    !isCorrect &&
                                    opt.id === userAnswer?.[0] &&
                                    opt.id !==
                                        correctAnswer.selected_ids?.[0] && (
                                        <XCircle
                                            className="ml-auto text-rose-500"
                                            size={18}
                                        />
                                    )}
                            </div>
                        ))}
                    </RadioGroup>
                );

            case 'multi_select':
                return (
                    <div className="space-y-3">
                        {question.options?.map((opt: any) => (
                            <div
                                key={opt.id}
                                className="flex items-center space-x-3"
                            >
                                <Checkbox
                                    id={opt.id}
                                    checked={
                                        isReview
                                            ? userAnswer?.includes(opt.id)
                                            : (answer?.includes(opt.id) ??
                                              false)
                                    }
                                    onCheckedChange={(_checked) => {
                                        if (!isReview) {
                                            const current = answer?.includes(
                                                opt.id,
                                            )
                                                ? answer.filter(
                                                      (a: string) =>
                                                          a !== opt.id,
                                                  )
                                                : [...(answer || []), opt.id];
                                            handleAnswerChange(
                                                question.id,
                                                current,
                                            );
                                        }
                                    }}
                                    disabled={isReview}
                                    className={cn(
                                        isReview &&
                                            isCorrect &&
                                            correctAnswer.selected_ids?.includes(
                                                opt.id,
                                            )
                                            ? 'data-[state=checked]:border-emerald-500 data-[state=checked]:bg-emerald-500/10'
                                            : isReview &&
                                                !isCorrect &&
                                                userAnswer?.includes(opt.id) &&
                                                !correctAnswer.selected_ids?.includes(
                                                    opt.id,
                                                )
                                              ? 'data-[state=checked]:border-rose-500 data-[state=checked]:bg-rose-500/10'
                                              : '',
                                    )}
                                />
                                <Label htmlFor={opt.id}>{opt.text}</Label>
                                {isReview &&
                                    correctAnswer.selected_ids?.includes(
                                        opt.id,
                                    ) && (
                                        <CheckCircle
                                            className="ml-auto text-emerald-500"
                                            size={18}
                                        />
                                    )}
                                {isReview &&
                                    !isCorrect &&
                                    userAnswer?.includes(opt.id) &&
                                    !correctAnswer.selected_ids?.includes(
                                        opt.id,
                                    ) && (
                                        <XCircle
                                            className="ml-auto text-rose-500"
                                            size={18}
                                        />
                                    )}
                            </div>
                        ))}
                    </div>
                );

            case 'fill_blank':
                return (
                    <Input
                        value={isReview ? userAnswer : (answer ?? '')}
                        onChange={(e) =>
                            !isReview &&
                            handleAnswerChange(question.id, e.target.value)
                        }
                        disabled={isReview}
                        placeholder="Type your answer..."
                        className={cn(
                            isReview &&
                                isCorrect &&
                                'border-emerald-500 bg-emerald-500/5',
                            isReview &&
                                !isCorrect &&
                                'border-rose-500 bg-rose-500/5',
                        )}
                    />
                );

            default:
                return (
                    <div className="text-muted-foreground">
                        Question type not supported
                    </div>
                );
        }
    };

    return (
        <div className="flex h-full flex-col">
            {/* Top Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b bg-background/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="flex items-center gap-4">
                    <h1 className="max-w-xs truncate text-lg font-semibold">
                        {title}
                    </h1>
                    <Badge
                        variant="secondary"
                        className="hidden sm:inline-flex"
                    >
                        Question {currentIndex + 1} of {questions.length}
                    </Badge>
                </div>

                <div className="flex items-center gap-4">
                    {timeLimit && (
                        <div
                            className={cn(
                                'flex items-center gap-2 font-mono text-lg font-medium',
                                timeRemaining < 120
                                    ? 'animate-pulse text-rose-500'
                                    : timeRemaining < 300
                                      ? 'text-amber-500'
                                      : '',
                            )}
                        >
                            <Timer size={20} />
                            <span>{formatTime(timeRemaining)}</span>
                        </div>
                    )}

                    <Button
                        variant={
                            flagged.has(currentQuestion.id)
                                ? 'default'
                                : 'outline'
                        }
                        size="icon"
                        onClick={() => toggleFlag(currentQuestion.id)}
                        className={
                            flagged.has(currentQuestion.id)
                                ? 'bg-amber-500/10 text-amber-500'
                                : ''
                        }
                        aria-label={
                            flagged.has(currentQuestion.id)
                                ? 'Unflag'
                                : 'Flag for review'
                        }
                    >
                        <FlagIcon size={18} />
                    </Button>

                    <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => setShowSubmitConfirm(true)}
                        disabled={isSubmitting}
                    >
                        Submit Exam
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto p-4">
                {currentQuestion.passage_or_context ? (
                    /* Split-screen mode */
                    <div className="grid h-[calc(100vh-200px)] gap-4 lg:grid-cols-12">
                        <div className="lg:col-span-6">
                            <Card className="h-full">
                                <CardHeader className="pb-2">
                                    <div className="flex items-center justify-between">
                                        <CardTitle>Passage / Context</CardTitle>
                                        <div className="flex items-center gap-1">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() =>
                                                    document.dispatchEvent(
                                                        new CustomEvent(
                                                            'font-decrease',
                                                        ),
                                                    )
                                                }
                                                aria-label="Decrease font size"
                                            >
                                                <span className="text-xs">
                                                    A-
                                                </span>
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() =>
                                                    document.dispatchEvent(
                                                        new CustomEvent(
                                                            'font-increase',
                                                        ),
                                                    )
                                                }
                                                aria-label="Increase font size"
                                            >
                                                <span className="text-xs">
                                                    A+
                                                </span>
                                            </Button>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="h-full overflow-hidden">
                                    <ScrollArea className="h-full">
                                        <div
                                            className="prose prose-sm max-w-none p-2"
                                            dangerouslySetInnerHTML={{
                                                __html: currentQuestion.passage_or_context,
                                            }}
                                        />
                                    </ScrollArea>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="lg:col-span-6">
                            <Card className="flex h-full flex-col">
                                <CardHeader>
                                    <CardTitle>
                                        {currentQuestion.prompt_text}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="flex-1 overflow-y-auto">
                                    {currentQuestion.media_url && (
                                        <div className="mb-4">
                                            {currentQuestion.question_type ===
                                            'audio_prompt' ? (
                                                <AudioPlayer
                                                    src={
                                                        currentQuestion.media_url
                                                    }
                                                    maxPlays={
                                                        currentQuestion.audio_max_plays
                                                    }
                                                    disabled={reviewMode}
                                                />
                                            ) : (
                                                <img
                                                    src={
                                                        currentQuestion.media_url
                                                    }
                                                    alt="Question diagram"
                                                    className="h-auto max-w-full rounded-lg"
                                                />
                                            )}
                                        </div>
                                    )}
                                    <div className="space-y-4">
                                        {renderQuestionInput(currentQuestion)}
                                    </div>

                                    {reviewMode && attemptResult && (
                                        <div className="mt-6 rounded-lg bg-muted/50 p-4">
                                            <h4 className="mb-2 font-medium">
                                                Explanation
                                            </h4>
                                            <p className="prose prose-sm">
                                                {currentQuestion.explanation}
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                ) : (
                    /* Standard centered card mode */
                    <div className="mx-auto max-w-3xl">
                        <Card>
                            {currentQuestion.media_url && (
                                <CardHeader className="pb-0">
                                    {currentQuestion.question_type ===
                                    'audio_prompt' ? (
                                        <AudioPlayer
                                            src={currentQuestion.media_url}
                                            maxPlays={
                                                currentQuestion.audio_max_plays
                                            }
                                            disabled={reviewMode}
                                        />
                                    ) : (
                                        <img
                                            src={currentQuestion.media_url}
                                            alt="Question diagram"
                                            className="h-auto max-w-full rounded-lg"
                                        />
                                    )}
                                </CardHeader>
                            )}
                            <CardContent className="space-y-6">
                                <div>
                                    <h3 className="mb-4 text-xl font-medium">
                                        {currentQuestion.prompt_text}
                                    </h3>
                                    {renderQuestionInput(currentQuestion)}
                                </div>

                                {reviewMode && attemptResult && (
                                    <div className="mt-6 rounded-lg bg-muted/50 p-4">
                                        <h4 className="mb-2 font-medium">
                                            Explanation
                                        </h4>
                                        <p className="prose prose-sm">
                                            {currentQuestion.explanation}
                                        </p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                )}

                {/* Question Palette */}
                <div className="mt-6">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Question Palette</CardTitle>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() =>
                                        document.dispatchEvent(
                                            new CustomEvent('toggle-palette'),
                                        )
                                    }
                                >
                                    <Layout size={18} className="mr-1" />
                                    Toggle Palette
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12">
                                {questions.map((q, idx) => (
                                    <Button
                                        key={q.id}
                                        variant={cn(
                                            idx === currentIndex
                                                ? 'default'
                                                : 'outline',
                                            flagged.has(q.id) &&
                                                idx !== currentIndex &&
                                                'border-amber-500 text-amber-500',
                                            reviewMode &&
                                                attemptResult &&
                                                checkAnswer(
                                                    q,
                                                    attemptResult
                                                        .answers_payload?.[
                                                        q.id
                                                    ],
                                                ) &&
                                                'border-emerald-500 bg-emerald-500/10',
                                            reviewMode &&
                                                attemptResult &&
                                                !checkAnswer(
                                                    q,
                                                    attemptResult
                                                        .answers_payload?.[
                                                        q.id
                                                    ],
                                                ) &&
                                                'border-rose-500 bg-rose-500/10',
                                            !answers[q.id] &&
                                                !flagged.has(q.id) &&
                                                'bg-muted',
                                        )}
                                        onClick={() => goToQuestion(idx)}
                                        className="h-10 w-10 text-sm"
                                    >
                                        <span className="flex items-center justify-center gap-1">
                                            {idx + 1}
                                            {flagged.has(q.id) && (
                                                <FlagIcon
                                                    size={10}
                                                    className="text-amber-500"
                                                />
                                            )}
                                        </span>
                                    </Button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Bottom Navigation */}
            <div className="sticky bottom-0 z-10 border-t bg-background/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
                    <Button
                        variant="outline"
                        onClick={() => goToQuestion(currentIndex - 1)}
                        disabled={currentIndex === 0}
                    >
                        <ChevronLeft size={18} className="mr-2" />
                        Previous
                    </Button>

                    <div className="flex flex-1 justify-center gap-2">
                        <Button
                            variant={
                                flagged.has(currentQuestion.id)
                                    ? 'default'
                                    : 'outline'
                            }
                            onClick={() => toggleFlag(currentQuestion.id)}
                        >
                            <FlagIcon size={16} className="mr-1" />
                            Flag
                        </Button>
                    </div>

                    <Button
                        onClick={
                            isLastQuestion
                                ? () => setShowSubmitConfirm(true)
                                : () => goToQuestion(currentIndex + 1)
                        }
                        disabled={isSubmitting}
                    >
                        {isLastQuestion ? 'Submit Exam' : 'Next'}
                        {!isLastQuestion && (
                            <ChevronRight size={18} className="ml-2" />
                        )}
                    </Button>
                </div>
            </div>

            {/* Submit Confirmation Modal */}
            {showSubmitConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <Card className="w-full max-w-md">
                        <CardHeader>
                            <CardTitle>Submit Exam?</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {unansweredCount > 0 && (
                                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-800">
                                    <AlertCircle
                                        size={20}
                                        className="mr-2 inline-block"
                                    />
                                    You have <strong>{unansweredCount}</strong>{' '}
                                    unanswered question(s).
                                </div>
                            )}
                            <p>
                                Are you sure you want to submit? You won't be
                                able to change your answers.
                            </p>
                            <div className="flex justify-end gap-2">
                                <Button
                                    variant="outline"
                                    onClick={() => setShowSubmitConfirm(false)}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="destructive"
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                >
                                    Submit Exam
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}

function checkAnswer(question: Question, userAnswer: any): boolean {
    if (!userAnswer) return false;
    const correct = question.correct_answer;

    switch (question.question_type) {
        case 'single_choice':
        case 'true_false':
            const correctIds = correct.selected_ids || [];
            const userIds = Array.isArray(userAnswer)
                ? userAnswer
                : [userAnswer];
            return (
                correctIds.length === userIds.length &&
                correctIds.every((id: string) => userIds.includes(id))
            );
        case 'multi_select':
            const correctMulti = correct.selected_ids || [];
            const userMulti = Array.isArray(userAnswer) ? userAnswer : [];
            return (
                correctMulti.length === userMulti.length &&
                correctMulti.every((id: string) => userMulti.includes(id))
            );
        case 'fill_blank':
            const accepted = correct.accepted_values || [];
            const caseSensitive = correct.case_sensitive ?? false;
            const userStr = String(userAnswer).trim();
            return accepted.some((val: string) =>
                caseSensitive
                    ? val === userStr
                    : val.toLowerCase() === userStr.toLowerCase(),
            );
        default:
            return false;
    }
}

function AudioPlayer({
    src,
    maxPlays,
    disabled,
}: {
    src: string;
    maxPlays?: number | null;
    disabled?: boolean;
}) {
    const [playsUsed, setPlaysUsed] = useState(0);
    const [canPlay, setCanPlay] = useState(true);
    const audioRef = useRef<HTMLAudioElement>(null);

    const handlePlay = () => {
        if (maxPlays && playsUsed >= maxPlays) return;
        void audioRef.current?.play();
        setPlaysUsed((prev) => prev + 1);
    };

    const handleEnded = () => {
        if (maxPlays && playsUsed >= maxPlays) {
            setCanPlay(false);
        }
    };

    return (
        <div className="space-y-2">
            <div className="flex items-center gap-4">
                <Button
                    variant="outline"
                    size="lg"
                    onClick={handlePlay}
                    disabled={disabled || !canPlay || !audioRef.current}
                    className="flex-1"
                >
                    <Volume2 size={20} className="mr-2" />
                    {canPlay ? 'Play Audio' : 'Playback Limit Reached'}
                </Button>
                {maxPlays && (
                    <Badge variant="secondary">
                        {canPlay
                            ? `Plays remaining: ${maxPlays - playsUsed} of ${maxPlays}`
                            : 'No plays remaining'}
                    </Badge>
                )}
            </div>
            <audio
                ref={audioRef}
                src={src}
                onEnded={handleEnded}
                preload="metadata"
            />
        </div>
    );
}

export default ExamPlayer;
