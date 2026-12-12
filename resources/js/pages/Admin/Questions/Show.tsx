import { Head } from '@inertiajs/react';
import { route } from '@/utils/route';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft } from 'lucide-react';

interface Question {
    id: number;
    chapter_id: number;
    chapter_topic_id: number | null;
    weekly_set_id: number | null;
    source: 'manual' | 'ai_weekly';
    question_type: string;
    passage_or_context: string | null;
    media_url: string | null;
    audio_max_plays: number | null;
    prompt_text: string;
    options: any[] | null;
    correct_answer: any;
    explanation: string;
    difficulty: string;
    status: string;
}

interface Chapter {
    id: number;
    title: string;
    subject: any;
}

interface Props {
    question: Question;
    chapter: Chapter;
    _chapterTopic: any;
}

export default function AdminQuestionsShow({
    question,
    chapter,
    _chapterTopic,
}: Props) {
    return (
        <>
            <Head title={question.prompt_text.slice(0, 50)} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => window.history.back()}
                        >
                            <ChevronLeft size={20} />
                        </Button>
                        <div>
                            <h1 className="truncate text-2xl font-semibold">
                                {question.prompt_text.slice(0, 50)}...
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                Question in {chapter.title}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            onClick={() => window.history.back()}
                        >
                            <ChevronLeft size={16} className="mr-1" />
                            Back
                        </Button>
                        <Button
                            onClick={() =>
                                (window.location.href = route(
                                    'admin.questions.edit',
                                    question.id,
                                ))
                            }
                        >
                            Edit
                        </Button>
                    </div>
                </div>

                <div className="flex-1 space-y-6 overflow-auto">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>{question.prompt_text}</CardTitle>
                                <div className="flex items-center gap-2">
                                    <Badge
                                        variant="secondary"
                                        className="capitalize"
                                    >
                                        {question.difficulty}
                                    </Badge>
                                    <Badge
                                        variant={
                                            question.status === 'published'
                                                ? 'default'
                                                : question.status === 'archived'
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
                                    <Badge variant="secondary">
                                        {question.source}
                                    </Badge>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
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

                            {question.media_url && (
                                <div>
                                    <div className="mb-2 font-medium">
                                        Media
                                    </div>
                                    {question.question_type ===
                                    'audio_prompt' ? (
                                        <audio
                                            controls
                                            src={question.media_url}
                                            className="w-full"
                                        />
                                    ) : (
                                        <img
                                            src={question.media_url}
                                            alt="Question media"
                                            className="h-auto max-w-full rounded-lg"
                                        />
                                    )}
                                </div>
                            )}

                            <div className="mb-2 font-medium">
                                Question Text
                            </div>
                            <div className="prose prose-sm">
                                {question.prompt_text}
                            </div>

                            {question.options &&
                                question.options.length > 0 && (
                                    <div className="ml-4 space-y-2">
                                        {question.options.map((opt: any) => (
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
                                                <span>{opt.text}</span>
                                            </div>
                                        ))}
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

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Difficulty
                                    </dt>
                                    <dd className="font-medium capitalize">
                                        {question.difficulty}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Status
                                    </dt>
                                    <dd className="font-medium capitalize">
                                        {question.status}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Source
                                    </dt>
                                    <dd className="font-medium">
                                        {question.source}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Type
                                    </dt>
                                    <dd className="font-medium capitalize">
                                        {question.question_type.replace(
                                            '_',
                                            ' ',
                                        )}
                                    </dd>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
