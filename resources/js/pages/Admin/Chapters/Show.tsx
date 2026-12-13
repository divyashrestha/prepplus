import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { route } from '@/utils/route';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft } from 'lucide-react';

interface Chapter {
    id: number;
    subject_id: number;
    title: string;
    slug: string;
    summary: string | null;
    content_markdown: string | null;
    estimated_minutes: number | null;
    order_index: number;
    questions_count: number;
}

interface Subject {
    id: number;
    title: string;
    exam: any;
}

interface Props {
    chapter: Chapter;
    subject: Subject;
}

export default function AdminChaptersShow({ chapter, subject }: Props) {
    return (
        <>
            <Head title={chapter.title} />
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
                            <h1 className="text-2xl font-semibold">
                                {chapter.title}
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                Chapter in {subject.title}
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
                                    'admin.chapters.edit',
                                    chapter.id,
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
                                <CardTitle>{chapter.title}</CardTitle>
                                <div className="flex items-center gap-2">
                                    <Badge variant="outline">
                                        {chapter.estimated_minutes || 0} min
                                    </Badge>
                                    <Badge variant="outline">
                                        {chapter.questions_count} questions
                                    </Badge>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Title
                                    </dt>
                                    <dd className="font-medium">
                                        {chapter.title}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Slug
                                    </dt>
                                    <dd className="font-mono font-medium">
                                        {chapter.slug}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Order Index
                                    </dt>
                                    <dd className="font-medium">
                                        {chapter.order_index}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Estimated Minutes
                                    </dt>
                                    <dd className="font-medium">
                                        {chapter.estimated_minutes || 'Not set'}
                                    </dd>
                                </div>
                            </dl>

                            {chapter.summary && (
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Summary
                                    </dt>
                                    <dd className="whitespace-pre-wrap">
                                        {chapter.summary}
                                    </dd>
                                </div>
                            )}

                            {chapter.content_markdown && (
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Content (Markdown)
                                    </dt>
                                    <dd className="font-mono text-sm whitespace-pre-wrap">
                                        {chapter.content_markdown}
                                    </dd>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Topics & Questions</CardTitle>
                                <Button size="sm" asChild>
                                    <Link
                                        href={route(
                                            'admin.chapters.questions.index',
                                            chapter.id,
                                        )}
                                    >
                                        Manage Questions
                                    </Link>
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="py-8 text-center text-sm text-muted-foreground">
                                No topics or questions yet. Create topics and
                                questions to get started.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
