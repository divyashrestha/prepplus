import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { route } from '@/utils/route';

import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { ChevronRight, BookOpen, Target, Flame } from 'lucide-react';
import { Exam, WeeklySet, UserAttempt } from '@/types/exam';

interface StudentDashboardProps {
    exams: Exam[];
    selectedExam: Exam | null;
    dashboardData: {
        chapters_studied: number;
        average_accuracy: number;
        total_attempts: number;
        weak_chapters: Array<{ chapter: any; accuracy: number }>;
    };
    recentAttempts: UserAttempt[];
    weeklySet: WeeklySet | null;
}

export default function StudentDashboard({
    exams,
    selectedExam,
    dashboardData,
    recentAttempts,
    weeklySet,
}: StudentDashboardProps) {
    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                {/* Top Summary Strip */}
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <h1 className="text-2xl font-semibold">Dashboard</h1>
                        <div className="flex items-center gap-2">
                            <Label
                                htmlFor="exam-select"
                                className="text-sm font-medium text-muted-foreground"
                            >
                                Exam:
                            </Label>
                            <select
                                id="exam-select"
                                value={selectedExam?.id || ''}
                                onChange={(e) =>
                                    (window.location.href = route(
                                        'student.dashboard',
                                        { exam_id: e.target.value },
                                    ))
                                }
                                className="w-48 rounded-md border p-2 focus:ring-2 focus:ring-primary focus:outline-none"
                            >
                                <option value="">Select Exam</option>
                                {exams.map((exam) => (
                                    <option key={exam.id} value={exam.id}>
                                        {exam.title}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* 3 KPI Cards */}
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Chapters Studied
                            </CardTitle>
                            <BookOpen className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {dashboardData.chapters_studied}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Completed chapters
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Average Accuracy
                            </CardTitle>
                            <Target className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {dashboardData.average_accuracy.toFixed(1)}%
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Across all attempts
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total Attempts
                            </CardTitle>
                            <Flame className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {dashboardData.total_attempts}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Practice sessions
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Featured Banner — "This Week's AI Challenge" */}
                {weeklySet && (
                    <Card className="border-primary/50 bg-primary/5">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                            <span className="text-xs font-bold">
                                                AI
                                            </span>
                                        </span>
                                        This Week's AI Challenge
                                    </CardTitle>
                                    <CardDescription>
                                        {weeklySet.title}
                                    </CardDescription>
                                </div>
                                <Badge variant="secondary">
                                    {weeklySet.questions?.length || 0} Questions
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-between">
                                <div className="space-y-1 text-sm">
                                    <p className="text-muted-foreground">
                                        Week of{' '}
                                        {new Date(
                                            weeklySet.week_start_date,
                                        ).toLocaleDateString()}
                                    </p>
                                    <p className="text-muted-foreground">
                                        {weeklySet.questions?.length || 0}{' '}
                                        questions • Mixed formats
                                    </p>
                                </div>
                                <Button asChild size="lg">
                                    <Link
                                        href={route(
                                            'student.exams.start-weekly-set',
                                            weeklySet.id,
                                        )}
                                    >
                                        <span className="mr-2">
                                            Start Challenge
                                        </span>
                                        <ChevronRight size={16} />
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Two-Column Lower Grid */}
                <div className="grid gap-4 lg:grid-cols-4">
                    {/* Left (75%): Subjects & Curriculum Progress */}
                    <div className="space-y-4 lg:col-span-3">
                        <h2 className="text-lg font-semibold">
                            Subjects & Curriculum Progress
                        </h2>
                        <div className="space-y-3">
                            {selectedExam?.subjects?.map((subject: any) => (
                                <Card
                                    key={subject.id}
                                    className="transition-shadow hover:shadow-md"
                                >
                                    <CardContent className="pt-4 pr-4 pb-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                                    <BookOpen className="h-5 w-5 text-primary" />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium">
                                                        {subject.title}
                                                    </h3>
                                                    <p className="text-sm text-muted-foreground">
                                                        {subject.chapters_count}{' '}
                                                        chapters
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Badge variant="outline">
                                                    {subject.chapters.length}{' '}
                                                    chapters
                                                </Badge>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    asChild
                                                >
                                                    <Link
                                                        href={route(
                                                            'student.chapters.show',
                                                            subject.chapters[0]
                                                                ?.id,
                                                        )}
                                                    >
                                                        View
                                                    </Link>
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                            {selectedExam?.subjects?.length === 0 && (
                                <Card>
                                    <CardContent className="py-8 text-center">
                                        <p className="text-muted-foreground">
                                            No subjects available for this exam.
                                        </p>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    </div>

                    {/* Right (25%): Weak Areas & Recent Attempts */}
                    <div className="space-y-4">
                        {/* Weak Areas */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Target className="h-4 w-4" />
                                    Weak Areas
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {dashboardData.weak_chapters.length > 0 ? (
                                    <div className="space-y-3">
                                        {dashboardData.weak_chapters.map(
                                            (weak: any) => (
                                                <div
                                                    key={weak.chapter.id}
                                                    className="space-y-1"
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm font-medium">
                                                            {weak.chapter.title}
                                                        </span>
                                                        <Badge
                                                            variant={
                                                                weak.accuracy <
                                                                50
                                                                    ? 'destructive'
                                                                    : 'secondary'
                                                            }
                                                        >
                                                            {weak.accuracy.toFixed(
                                                                1,
                                                            )}
                                                            %
                                                        </Badge>
                                                    </div>
                                                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                                                        <div
                                                            className="h-full bg-rose-500"
                                                            style={{
                                                                width: `${weak.accuracy}%`,
                                                            }}
                                                        />
                                                    </div>
                                                    <div className="flex justify-end">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            asChild
                                                        >
                                                            <Link
                                                                href={route(
                                                                    'student.chapters.show',
                                                                    weak.chapter
                                                                        .id,
                                                                )}
                                                            >
                                                                Review
                                                            </Link>
                                                        </Button>
                                                    </div>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                ) : (
                                    <p className="py-4 text-center text-muted-foreground">
                                        No weak areas detected! Keep up the good
                                        work.
                                    </p>
                                )}
                            </CardContent>
                        </Card>

                        {/* Recent Attempts */}
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle className="text-sm">
                                    Recent Attempts
                                </CardTitle>
                                <Button variant="ghost" size="sm" asChild>
                                    <Link href={route('student.attempts')}>
                                        View All
                                        <ChevronRight
                                            size={12}
                                            className="ml-1"
                                        />
                                    </Link>
                                </Button>
                            </CardHeader>
                            <CardContent>
                                {recentAttempts.length > 0 ? (
                                    <div className="space-y-3">
                                        {recentAttempts.map((attempt: any) => (
                                            <div
                                                key={attempt.id}
                                                className="flex items-center justify-between rounded-lg bg-muted/50 p-3"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                                        <BookOpen className="h-5 w-5 text-primary" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium">
                                                            {attempt.exam
                                                                ?.title ||
                                                                'Exam'}
                                                        </p>
                                                        <p className="text-xs text-muted-foreground">
                                                            {attempt.chapter
                                                                ?.title ||
                                                                (attempt.weekly_set
                                                                    ? 'Weekly Set'
                                                                    : 'Practice')}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Badge
                                                        variant={
                                                            attempt.score >= 70
                                                                ? 'default'
                                                                : 'destructive'
                                                        }
                                                    >
                                                        {attempt.score.toFixed(
                                                            1,
                                                        )}
                                                        %
                                                    </Badge>
                                                    <span className="text-xs text-muted-foreground">
                                                        {formatDuration(
                                                            attempt.duration_seconds,
                                                        )}
                                                    </span>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        asChild
                                                    >
                                                        <Link
                                                            href={route(
                                                                'student.exam.result',
                                                                attempt.id,
                                                            )}
                                                        >
                                                            <ChevronRight
                                                                size={14}
                                                            />
                                                        </Link>
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="py-4 text-center text-muted-foreground">
                                        No attempts yet. Start practicing!
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
}

function formatDuration(seconds: number | null): string {
    if (!seconds) return 'N/A';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}
