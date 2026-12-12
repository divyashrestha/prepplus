import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import { route } from '@inertiajs/react';
import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    CheckCircle,
    X,
    Edit,
    RotateCcw,
    Trash2,
    Save,
    Check,
} from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { WeeklySet } from '@/types/exam';

interface WeeklySetReviewPageProps {
    sets: WeeklySet[];
    set?: WeeklySet;
    questions?: any[];
}

export default function WeeklySetReviewPage({
    sets,
    set: weeklySet,
    questions = [],
}: WeeklySetReviewPageProps) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editData, setEditData] = useState<any>(null);

    const { post, processing } = useForm({});

    const handleApprove = (questionId: number) => {
        post(route('reviewer.questions.approve', questionId), {
            onSuccess: () => window.location.reload(),
        });
    };

    const handleArchive = (questionId: number) => {
        post(route('reviewer.questions.archive', questionId), {
            onSuccess: () => window.location.reload(),
        });
    };

    const handlePublishSet = (setId: number) => {
        post(route('reviewer.weekly-sets.publish', setId), {
            onSuccess: () => window.location.reload(),
        });
    };

    const startEdit = (question: any) => {
        setEditingId(question.id);
        setEditData({
            question_type: question.question_type,
            prompt_text: question.prompt_text,
            passage_or_context: question.passage_or_context || '',
            options: question.options || [],
            correct_answer: question.correct_answer,
            explanation: question.explanation,
            difficulty: question.difficulty,
        });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditData(null);
    };

    const saveEdit = (questionId: number) => {
        post(route('reviewer.questions.update', questionId), {
            data: editData,
            onSuccess: () => {
                setEditingId(null);
                setEditData(null);
            },
        });
    };

    const handleRegenerate = (_questionId: number) => {
        if (
            confirm(
                'Regenerate this question? This will create a new AI-generated version.',
            )
        ) {
            alert('Regeneration not yet implemented');
        }
    };

    // List view
    if (!weeklySet) {
        return (
            <>
                <Head title="Weekly Set Review Queue" />
                <div className="flex h-full flex-col p-4">
                    <div className="mb-6 flex items-center justify-between">
                        <h1 className="text-2xl font-semibold">
                            Weekly Set Review Queue
                        </h1>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {sets.map((s) => (
                            <Card
                                key={s.id}
                                className="transition-shadow hover:shadow-md"
                            >
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <CardTitle>{s.title}</CardTitle>
                                        <Badge
                                            variant={
                                                s.status === 'published'
                                                    ? 'default'
                                                    : 'secondary'
                                            }
                                        >
                                            {s.status}
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        {new Date(
                                            s.week_start_date,
                                        ).toLocaleDateString()}
                                    </p>
                                </CardHeader>
                                <CardContent>
                                    <p className="mb-4 text-sm text-muted-foreground">
                                        {s.exam?.title}
                                    </p>
                                    <div className="flex gap-2">
                                        <Button
                                            variant={
                                                s.status === 'published'
                                                    ? 'secondary'
                                                    : 'default'
                                            }
                                            onClick={() =>
                                                (window.location.href = route(
                                                    'reviewer.weekly-sets.show',
                                                    s.id,
                                                ))
                                            }
                                        >
                                            {s.status === 'published'
                                                ? 'View'
                                                : 'Review'}
                                        </Button>
                                        {s.status !== 'published' && (
                                            <Button
                                                variant="destructive"
                                                onClick={() =>
                                                    handlePublishSet(s.id)
                                                }
                                                disabled={processing}
                                            >
                                                Publish
                                            </Button>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </>
        );
    }

    // Detail view
    const approvedCount = questions.filter(
        (q: any) => q.status === 'published',
    ).length;

    return (
        <>
            <Head title={`Review: ${weeklySet.title}`} />
            <div className="flex h-full flex-col p-4">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold">
                            {weeklySet.title}
                        </h1>
                        <p className="text-muted-foreground">
                            {weeklySet.exam?.title}
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <Badge
                            variant={
                                weeklySet.status === 'published'
                                    ? 'default'
                                    : 'secondary'
                            }
                        >
                            {weeklySet.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                            {approvedCount} / {questions.length} Approved
                        </span>
                        {weeklySet.status !== 'published' && (
                            <Button
                                onClick={() => handlePublishSet(weeklySet.id)}
                                disabled={processing}
                            >
                                <Check size={16} className="mr-2" />
                                Publish Approved Set
                            </Button>
                        )}
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-12">
                    {/* Source Reference Drawer */}
                    <div className="lg:col-span-4">
                        <Card className="h-full">
                            <CardHeader>
                                <CardTitle>Source Reference</CardTitle>
                            </CardHeader>
                            <CardContent className="h-[calc(100vh-300px)] overflow-auto">
                                <div
                                    className="prose prose-sm max-w-none"
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            weeklySet.questions[0]?.chapter
                                                ?.content_markdown ||
                                            'No source content available',
                                    }}
                                />
                            </CardContent>
                        </Card>
                    </div>

                    {/* Question Editor */}
                    <div className="space-y-6 lg:col-span-8">
                        {questions.map((question: any, idx: number) => (
                            <Card
                                key={question.id}
                                className={cn(
                                    'transition-colors',
                                    question.status === 'published' &&
                                        'border-emerald-500',
                                    question.status === 'archived' &&
                                        'border-rose-500 opacity-60',
                                    question.status === 'draft' &&
                                        'border-amber-500',
                                )}
                            >
                                <CardHeader className="pb-2">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <Badge variant="outline">
                                                {idx + 1}
                                            </Badge>
                                            <Badge
                                                variant={
                                                    question.status ===
                                                    'published'
                                                        ? 'default'
                                                        : question.status ===
                                                            'archived'
                                                          ? 'destructive'
                                                          : 'secondary'
                                                }
                                            >
                                                {question.status}
                                            </Badge>
                                            <Badge
                                                variant="secondary"
                                                className="capitalize"
                                            >
                                                {question.question_type.replace(
                                                    '_',
                                                    ' ',
                                                )}
                                            </Badge>
                                            <Badge
                                                variant="secondary"
                                                className="capitalize"
                                            >
                                                {question.difficulty}
                                            </Badge>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {editingId === question.id ? (
                                                <div>
                                                    <Button
                                                        variant="secondary"
                                                        size="sm"
                                                        onClick={cancelEdit}
                                                    >
                                                        <X
                                                            size={14}
                                                            className="mr-1"
                                                        />
                                                        Cancel
                                                    </Button>
                                                    <Button
                                                        onClick={() =>
                                                            saveEdit(
                                                                question.id,
                                                            )
                                                        }
                                                        disabled={processing}
                                                    >
                                                        <Save
                                                            size={14}
                                                            className="mr-1"
                                                        />
                                                        Save
                                                    </Button>
                                                </div>
                                            ) : (
                                                <div>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() =>
                                                            startEdit(question)
                                                        }
                                                        aria-label="Edit"
                                                    >
                                                        <Edit size={16} />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() =>
                                                            handleRegenerate(
                                                                question.id,
                                                            )
                                                        }
                                                        aria-label="Regenerate"
                                                    >
                                                        <RotateCcw size={16} />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() =>
                                                            handleApprove(
                                                                question.id,
                                                            )
                                                        }
                                                        disabled={
                                                            processing ||
                                                            question.status ===
                                                                'published'
                                                        }
                                                        aria-label="Approve"
                                                    >
                                                        <CheckCircle
                                                            size={16}
                                                            className="text-emerald-500"
                                                        />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() =>
                                                            handleArchive(
                                                                question.id,
                                                            )
                                                        }
                                                        disabled={
                                                            processing ||
                                                            question.status ===
                                                                'archived'
                                                        }
                                                        aria-label="Archive"
                                                    >
                                                        <Trash2
                                                            size={16}
                                                            className="text-rose-500"
                                                        />
                                                    </Button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {question.passage_or_context && (
                                        <div className="rounded-lg bg-muted/50 p-4">
                                            <div className="mb-2 font-medium">
                                                Passage / Context
                                            </div>
                                            <div
                                                className="prose prose-sm"
                                                dangerouslySetInnerHTML={{
                                                    __html: question.passage_or_context,
                                                }}
                                            />
                                        </div>
                                    )}

                                    {editingId === question.id ? (
                                        <div className="space-y-4">
                                            <div>
                                                <Label>Question Type</Label>
                                                <select
                                                    value={
                                                        editData.question_type
                                                    }
                                                    onChange={(e) =>
                                                        setEditData({
                                                            ...editData,
                                                            question_type:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="mt-1 w-full rounded border p-2"
                                                >
                                                    <option value="single_choice">
                                                        Single Choice
                                                    </option>
                                                    <option value="multi_select">
                                                        Multi Select
                                                    </option>
                                                    <option value="true_false">
                                                        True/False
                                                    </option>
                                                    <option value="fill_blank">
                                                        Fill Blank
                                                    </option>
                                                    <option value="passage_based">
                                                        Passage Based
                                                    </option>
                                                    <option value="audio_prompt">
                                                        Audio Prompt
                                                    </option>
                                                </select>
                                            </div>

                                            <div>
                                                <Label>Passage / Context</Label>
                                                <Textarea
                                                    value={
                                                        editData.passage_or_context
                                                    }
                                                    onChange={(e) =>
                                                        setEditData({
                                                            ...editData,
                                                            passage_or_context:
                                                                e.target.value,
                                                        })
                                                    }
                                                    rows={3}
                                                    className="mt-1"
                                                />
                                            </div>

                                            <div>
                                                <Label>Question Text</Label>
                                                <Textarea
                                                    value={editData.prompt_text}
                                                    onChange={(e) =>
                                                        setEditData({
                                                            ...editData,
                                                            prompt_text:
                                                                e.target.value,
                                                        })
                                                    }
                                                    rows={2}
                                                    className="mt-1"
                                                />
                                            </div>

                                            {[
                                                'single_choice',
                                                'multi_select',
                                                'true_false',
                                                'passage_based',
                                            ].includes(
                                                editData.question_type,
                                            ) && (
                                                <div className="space-y-2">
                                                    <Label>Options</Label>
                                                    {editData.options?.map(
                                                        (
                                                            opt: any,
                                                            i: number,
                                                        ) => (
                                                            <div
                                                                key={i}
                                                                className="flex gap-2"
                                                            >
                                                                <Input
                                                                    value={
                                                                        opt.id
                                                                    }
                                                                    onChange={(
                                                                        e,
                                                                    ) => {
                                                                        const newOpts =
                                                                            [
                                                                                ...editData.options,
                                                                            ];
                                                                        newOpts[
                                                                            i
                                                                        ] = {
                                                                            ...newOpts[
                                                                                i
                                                                            ],
                                                                            id: e
                                                                                .target
                                                                                .value,
                                                                        };
                                                                        setEditData(
                                                                            {
                                                                                ...editData,
                                                                                options:
                                                                                    newOpts,
                                                                            },
                                                                        );
                                                                    }}
                                                                    placeholder="ID (A, B, C...)"
                                                                    className="w-16"
                                                                />
                                                                <Input
                                                                    value={
                                                                        opt.text
                                                                    }
                                                                    onChange={(
                                                                        e,
                                                                    ) => {
                                                                        const newOpts =
                                                                            [
                                                                                ...editData.options,
                                                                            ];
                                                                        newOpts[
                                                                            i
                                                                        ] = {
                                                                            ...newOpts[
                                                                                i
                                                                            ],
                                                                            text: e
                                                                                .target
                                                                                .value,
                                                                        };
                                                                        setEditData(
                                                                            {
                                                                                ...editData,
                                                                                options:
                                                                                    newOpts,
                                                                            },
                                                                        );
                                                                    }}
                                                                    placeholder="Option text"
                                                                    className="flex-1"
                                                                />
                                                            </div>
                                                        ),
                                                    )}
                                                </div>
                                            )}

                                            {editData.question_type ===
                                                'fill_blank' && (
                                                <div>
                                                    <Label>
                                                        Accepted Answers (comma
                                                        separated)
                                                    </Label>
                                                    <Input
                                                        value={
                                                            editData.correct_answer?.accepted_values?.join(
                                                                ', ',
                                                            ) || ''
                                                        }
                                                        onChange={(e) =>
                                                            setEditData({
                                                                ...editData,
                                                                correct_answer:
                                                                    {
                                                                        ...editData.correct_answer,
                                                                        accepted_values:
                                                                            e.target.value
                                                                                .split(
                                                                                    ',',
                                                                                )
                                                                                .map(
                                                                                    (
                                                                                        v: string,
                                                                                    ) =>
                                                                                        v.trim(),
                                                                                )
                                                                                .filter(
                                                                                    Boolean,
                                                                                ),
                                                                        selected_ids:
                                                                            null,
                                                                        case_sensitive: false,
                                                                    },
                                                            })
                                                        }
                                                        placeholder="answer1, answer2, answer3"
                                                        className="mt-1"
                                                    />
                                                </div>
                                            )}

                                            {[
                                                'single_choice',
                                                'multi_select',
                                                'true_false',
                                                'passage_based',
                                            ].includes(
                                                editData.question_type,
                                            ) && (
                                                <div>
                                                    <Label>
                                                        Correct Answer (IDs)
                                                    </Label>
                                                    <Input
                                                        value={
                                                            editData.correct_answer?.selected_ids?.join(
                                                                ', ',
                                                            ) || ''
                                                        }
                                                        onChange={(e) =>
                                                            setEditData({
                                                                ...editData,
                                                                correct_answer:
                                                                    {
                                                                        ...editData.correct_answer,
                                                                        selected_ids:
                                                                            e.target.value
                                                                                .split(
                                                                                    ',',
                                                                                )
                                                                                .map(
                                                                                    (
                                                                                        v: string,
                                                                                    ) =>
                                                                                        v.trim(),
                                                                                )
                                                                                .filter(
                                                                                    Boolean,
                                                                                ),
                                                                        accepted_values:
                                                                            null,
                                                                        case_sensitive:
                                                                            null,
                                                                    },
                                                            })
                                                        }
                                                        placeholder="A, B, C..."
                                                        className="mt-1"
                                                    />
                                                </div>
                                            )}

                                            <div>
                                                <Label>Explanation</Label>
                                                <Textarea
                                                    value={editData.explanation}
                                                    onChange={(e) =>
                                                        setEditData({
                                                            ...editData,
                                                            explanation:
                                                                e.target.value,
                                                        })
                                                    }
                                                    rows={4}
                                                    className="mt-1"
                                                />
                                            </div>

                                            <div>
                                                <Label>Difficulty</Label>
                                                <select
                                                    value={editData.difficulty}
                                                    onChange={(e) =>
                                                        setEditData({
                                                            ...editData,
                                                            difficulty:
                                                                e.target.value,
                                                        })
                                                    }
                                                    className="mt-1 w-full rounded border p-2"
                                                >
                                                    <option value="easy">
                                                        Easy
                                                    </option>
                                                    <option value="medium">
                                                        Medium
                                                    </option>
                                                    <option value="hard">
                                                        Hard
                                                    </option>
                                                </select>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            {question.passage_or_context && (
                                                <div className="rounded-lg bg-muted/50 p-4">
                                                    <div className="mb-2 font-medium">
                                                        Passage / Context
                                                    </div>
                                                    <div
                                                        className="prose prose-sm"
                                                        dangerouslySetInnerHTML={{
                                                            __html: question.passage_or_context,
                                                        }}
                                                    />
                                                </div>
                                            )}

                                            <div className="font-medium">
                                                {question.prompt_text}
                                            </div>

                                            {question.options &&
                                                question.options.length > 0 && (
                                                    <div className="ml-4 space-y-2">
                                                        {question.options.map(
                                                            (opt: any) => (
                                                                <div
                                                                    key={opt.id}
                                                                    className="flex items-center gap-3"
                                                                >
                                                                    <span className="flex h-6 w-6 items-center justify-center rounded-full border text-sm font-medium">
                                                                        {question.correct_answer?.selected_ids?.includes(
                                                                            opt.id,
                                                                        )
                                                                            ? '✓'
                                                                            : opt.id}
                                                                    </span>
                                                                    <span>
                                                                        {
                                                                            opt.text
                                                                        }
                                                                    </span>
                                                                </div>
                                                            ),
                                                        )}
                                                    </div>
                                                )}

                                            {question.question_type ===
                                                'fill_blank' && (
                                                <div className="ml-4">
                                                    <p className="font-medium">
                                                        Accepted Answers:
                                                    </p>
                                                    <p className="ml-4 text-muted-foreground">
                                                        {question.correct_answer?.accepted_values?.join(
                                                            ', ',
                                                        )}
                                                    </p>
                                                </div>
                                            )}

                                            <div className="rounded-lg bg-muted/50 p-4">
                                                <div className="mb-2 font-medium">
                                                    Explanation
                                                </div>
                                                <div className="prose prose-sm">
                                                    {question.explanation}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
