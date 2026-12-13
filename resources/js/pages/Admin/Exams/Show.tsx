import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { route } from '@/utils/route';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, Plus } from 'lucide-react';

interface Exam {
    id: number;
    title: string;
    slug: string;
    type: string;
    description: string | null;
    auto_publish_ai: boolean;
    is_active: boolean;
    subjects_count: number;
    weekly_sets_count: number;
    subjects: any[];
    weekly_sets: any[];
}

interface Props {
    exam: Exam;
}

export default function AdminExamsShow({ exam }: Props) {
    return (
        <>
            <Head title={exam.title} />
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
                                {exam.title}
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                {exam.type} Exam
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
                                    'admin.exams.edit',
                                    exam.id,
                                ))
                            }
                        >
                            <Plus size={16} className="mr-1" />
                            Edit
                        </Button>
                    </div>
                </div>

                <div className="flex-1 space-y-6 overflow-auto">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Exam Details</CardTitle>
                                <div className="flex items-center gap-2">
                                    <Badge
                                        variant={
                                            exam.is_active
                                                ? 'default'
                                                : 'secondary'
                                        }
                                    >
                                        {exam.is_active ? 'Active' : 'Inactive'}
                                    </Badge>
                                    <Badge
                                        variant="outline"
                                        className="capitalize"
                                    >
                                        {exam.type}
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
                                        {exam.title}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Slug
                                    </dt>
                                    <dd className="font-mono font-medium">
                                        {exam.slug}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Type
                                    </dt>
                                    <dd className="font-medium capitalize">
                                        {exam.type}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Status
                                    </dt>
                                    <dd className="font-medium capitalize">
                                        {exam.is_active ? 'Active' : 'Inactive'}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Subjects
                                    </dt>
                                    <dd className="font-medium">
                                        {exam.subjects_count}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-muted-foreground">
                                        Weekly Sets
                                    </dt>
                                    <dd className="font-medium">
                                        {exam.weekly_sets_count}
                                    </dd>
                                </div>
                                <div className="md:col-span-2">
                                    <dt className="text-sm text-muted-foreground">
                                        Auto-publish AI Questions
                                    </dt>
                                    <dd className="font-medium">
                                        {exam.auto_publish_ai ? 'Yes' : 'No'}
                                    </dd>
                                </div>
                                <div className="md:col-span-2">
                                    <dt className="text-sm text-muted-foreground">
                                        Description
                                    </dt>
                                    <dd className="whitespace-pre-wrap">
                                        {exam.description ||
                                            'No description provided'}
                                    </dd>
                                </div>
                            </dl>
                        </CardContent>
                    </Card>

                    <div className="grid gap-4 md:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle>
                                        Subjects ({exam.subjects_count})
                                    </CardTitle>
                                    <Button size="sm" asChild>
                                        <Link
                                            href={route(
                                                'admin.exams.subjects.index',
                                                exam.id,
                                            )}
                                        >
                                            View All
                                        </Link>
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2">
                                    {exam.subjects
                                        .slice(0, 5)
                                        .map((subject: any) => (
                                            <li
                                                key={subject.id}
                                                className="flex items-center justify-between"
                                            >
                                                <span>{subject.title}</span>
                                                <Badge variant="outline">
                                                    {subject.chapters_count}{' '}
                                                    chapters
                                                </Badge>
                                            </li>
                                        ))}
                                    {exam.subjects.length > 5 && (
                                        <li className="py-2 text-center text-muted-foreground">
                                            ... and {exam.subjects.length - 5}{' '}
                                            more
                                        </li>
                                    )}
                                </ul>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle>
                                        Recent Weekly Sets (
                                        {exam.weekly_sets_count})
                                    </CardTitle>
                                    <Button size="sm" asChild>
                                        <Link
                                            href={route(
                                                'reviewer.weekly-sets.show',
                                                exam.id,
                                            )}
                                        >
                                            Review Queue
                                        </Link>
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2">
                                    {exam.weekly_sets
                                        .slice(0, 5)
                                        .map((ws: any) => (
                                            <li
                                                key={ws.id}
                                                className="flex items-center justify-between"
                                            >
                                                <span>{ws.title}</span>
                                                <Badge
                                                    variant={
                                                        ws.status ===
                                                        'published'
                                                            ? 'default'
                                                            : 'secondary'
                                                    }
                                                >
                                                    {ws.status}
                                                </Badge>
                                            </li>
                                        ))}
                                    {exam.weekly_sets.length > 5 && (
                                        <li className="py-2 text-center text-muted-foreground">
                                            ... and{' '}
                                            {exam.weekly_sets.length - 5} more
                                        </li>
                                    )}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
}
