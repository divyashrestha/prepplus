import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { route } from '@/utils/route';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft } from 'lucide-react';
import { Subject } from '@/types/exam';

interface Props {
    subject: Subject;
}

export default function AdminSubjectsShow({ subject }: Props) {
    return (
        <>
            <Head title={subject.title} />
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
                                {subject.title}
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                Subject in{' '}
                                {subject.exam?.title || 'Unknown Exam'}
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
                    </div>
                </div>

                <div className="flex-1 space-y-6 overflow-auto">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>{subject.title}</CardTitle>
                                <div className="flex items-center gap-2">
                                    <Button
                                        onClick={() =>
                                            (window.location.href = route(
                                                'admin.subjects.edit',
                                                subject.id,
                                            ))
                                        }
                                    >
                                        Edit
                                    </Button>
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
                                        {subject.title}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Slug
                                    </dt>
                                    <dd className="font-mono font-medium">
                                        {subject.slug}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Order Index
                                    </dt>
                                    <dd className="font-medium">
                                        {subject.order_index}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Chapters
                                    </dt>
                                    <dd className="font-medium">
                                        {subject.chapters_count}
                                    </dd>
                                </div>
                            </dl>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>
                                    Chapters ({subject.chapters_count})
                                </CardTitle>
                                <Button size="sm" asChild>
                                    <Link
                                        href={route(
                                            'admin.subjects.chapters.index',
                                            subject.id,
                                        )}
                                    >
                                        View All
                                    </Link>
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="py-8 text-center text-sm text-muted-foreground">
                                No chapters yet. Create the first chapter to get
                                started.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
