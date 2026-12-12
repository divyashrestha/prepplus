import { Button } from '@/components/ui/button';
import { Flag, CheckCircle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Question } from '@/types/exam';

interface QuestionPaletteProps {
    questions: Question[];
    currentIndex: number;
    answers: Record<string, any>;
    flagged: Set<number>;
    reviewMode?: boolean;
    attemptResult?: any;
    onGoToQuestion: (index: number) => void;
    onToggleFlag: (questionId: number) => void;
    _onToggleFlag?: (questionId: number) => void;
    _className?: string;
}

export function QuestionPalette({
    questions,
    currentIndex,
    answers,
    flagged,
    reviewMode = false,
    attemptResult = null,
    onGoToQuestion,
    _onToggleFlag,
    _className,
}: QuestionPaletteProps) {
    const getQuestionStatus = (question: Question, _idx: number) => {
        if (reviewMode && attemptResult) {
            const userAnswer = attemptResult.answers_payload?.[question.id];
            const isCorrect = checkAnswer(question, userAnswer);
            if (isCorrect) return 'correct';
            if (userAnswer) return 'incorrect';
            return 'unanswered';
        }

        const answer = answers[question.id];
        const hasAnswer =
            answer !== undefined &&
            answer !== null &&
            (Array.isArray(answer) ? answer.length > 0 : answer !== '');

        if (flagged.has(question.id)) return 'flagged';
        if (hasAnswer) return 'answered';
        return 'unanswered';
    };

    const getButtonVariant = (status: string, isCurrent: boolean) => {
        if (isCurrent) return 'default';
        switch (status) {
            case 'correct':
                return 'secondary';
            case 'incorrect':
                return 'destructive';
            case 'flagged':
                return 'outline';
            case 'answered':
                return 'secondary';
            default:
                return 'outline';
        }
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <h4 className="font-medium">Question Palette</h4>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <span className="h-3 w-3 rounded border border-emerald-500 bg-emerald-500/20" />
                        <span>Correct</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="h-3 w-3 rounded border border-rose-500 bg-rose-500/20" />
                        <span>Incorrect</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="h-3 w-3 rounded border border-amber-500 bg-amber-500/20" />
                        <span>Flagged</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="h-3 w-3 rounded border border-muted-foreground/50 bg-muted" />
                        <span>Unanswered</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="h-3 w-3 rounded border border-primary bg-primary/20" />
                        <span>Current</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12">
                {questions.map((q, idx) => {
                    const status = getQuestionStatus(q, idx);
                    const isCurrent = idx === currentIndex;
                    const variant = getButtonVariant(status, isCurrent);

                    return (
                        <Button
                            key={q.id}
                            variant={variant}
                            onClick={() => onGoToQuestion(idx)}
                            className={cn(
                                'relative h-10 w-10 text-sm',
                                isCurrent &&
                                    'ring-2 ring-primary ring-offset-2',
                            )}
                        >
                            <span className="flex items-center justify-center gap-1">
                                {idx + 1}
                                {flagged.has(q.id) && !isCurrent && (
                                    <Flag
                                        size={10}
                                        className="text-amber-500"
                                    />
                                )}
                                {reviewMode &&
                                    attemptResult &&
                                    (() => {
                                        const userAnswer =
                                            attemptResult.answers_payload?.[
                                                q.id
                                            ];
                                        const isCorrect = checkAnswer(
                                            questions.find(
                                                (qq) => qq.id === q.id,
                                            )!,
                                            userAnswer,
                                        );
                                        if (userAnswer) {
                                            return isCorrect ? (
                                                <CheckCircle
                                                    size={10}
                                                    className="text-emerald-500"
                                                />
                                            ) : (
                                                <XCircle
                                                    size={10}
                                                    className="text-rose-500"
                                                />
                                            );
                                        }
                                        return null;
                                    })()}
                            </span>
                        </Button>
                    );
                })}
            </div>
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

export default QuestionPalette;
