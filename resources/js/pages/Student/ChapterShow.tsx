import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { route } from '@/utils/route';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    ChevronLeft,
    ChevronRight,
    BookOpen,
    Play,
    Target,
} from 'lucide-react';
import { Chapter } from '@/types/exam';

interface ChapterShowProps {
    chapter: Chapter;
    questionCount: number;
    weeklyQuestionCount: number;
    prevChapter: Chapter | null;
    nextChapter: Chapter | null;
}

export default function ChapterShow({
    chapter,
    questionCount,
    weeklyQuestionCount,
    prevChapter,
    nextChapter,
}: ChapterShowProps) {
    return (
        <>
            <Head title={chapter.title} />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                {/* Top Breadcrumb & Action Bar */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => window.history.back()}
                        >
                            <ChevronLeft size={20} />
                        </Button>
                        <nav
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                            aria-label="Breadcrumb"
                        >
                            <Link
                                href={route('student.dashboard')}
                                className="hover:underline"
                            >
                                Dashboard
                            </Link>
                            <ChevronRight size={14} />
                            <Link
                                href={route('student.dashboard', {
                                    exam_id: chapter.subject?.exam_id,
                                })}
                                className="hover:underline"
                            >
                                {chapter.subject?.exam?.title}
                            </Link>
                            <ChevronRight size={14} />
                            <Link
                                href={route(
                                    'student.chapters.show',
                                    chapter.subject?.id,
                                )}
                                className="hover:underline"
                            >
                                {chapter.subject?.title}
                            </Link>
                            <ChevronRight size={14} />
                            <span className="max-w-[200px] truncate font-medium">
                                {chapter.title}
                            </span>
                        </nav>
                    </div>

                    <div className="flex items-center gap-2">
                        {prevChapter && (
                            <Button variant="outline" size="sm" asChild>
                                <Link
                                    href={route(
                                        'student.chapters.show',
                                        prevChapter.id,
                                    )}
                                >
                                    <ChevronLeft size={14} className="mr-1" />
                                    Previous
                                </Link>
                            </Button>
                        )}
                        {nextChapter && (
                            <Button variant="outline" size="sm" asChild>
                                <Link
                                    href={route(
                                        'student.chapters.show',
                                        nextChapter.id,
                                    )}
                                >
                                    Next
                                    <ChevronRight size={14} className="ml-1" />
                                </Link>
                            </Button>
                        )}
                    </div>
                </div>

                {/* Main Layout */}
                <div className="flex-1 space-y-6 overflow-auto">
                    {/* Top Action Bar */}
                    <div className="flex flex-col gap-4 rounded-xl bg-muted/50 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-2xl font-semibold">
                                {chapter.title}
                            </h1>
                            <p className="mt-1 text-muted-foreground">
                                {chapter.estimated_minutes
                                    ? `${chapter.estimated_minutes} min read`
                                    : ''}
                                {chapter.subject &&
                                    ` • ${chapter.subject.title}`}
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            {chapter.content_markdown && (
                                <Button variant="outline" size="sm" asChild>
                                    <Link
                                        href={route(
                                            'student.chapters.show',
                                            chapter.id,
                                        )}
                                    >
                                        <BookOpen size={16} className="mr-1" />
                                        Read Chapter
                                    </Link>
                                </Button>
                            )}
                            <Button variant="default" size="sm" asChild>
                                <Link
                                    href={route(
                                        'student.exams.start-chapter',
                                        chapter.id,
                                    )}
                                >
                                    <Target size={16} className="mr-1" />
                                    Practice Chapter ({questionCount} Qs)
                                </Link>
                            </Button>
                            {weeklyQuestionCount > 0 && (
                                <Button variant="outline" size="sm" asChild>
                                    <Link
                                        href={route(
                                            'student.exams.start-weekly-set',
                                            chapter.weekly_sets?.[0]?.id,
                                        )}
                                    >
                                        <Play size={16} className="mr-1" />
                                        This Week's AI Set (
                                        {weeklyQuestionCount} Qs)
                                    </Link>
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Main Reading Pane */}
                    <Card className="mx-auto max-w-4xl">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>{chapter.title}</CardTitle>
                                <div className="flex items-center gap-2">
                                    <Badge variant="outline">
                                        {chapter.estimated_minutes || 0} min
                                    </Badge>
                                    <Badge variant="outline">
                                        {questionCount} questions
                                    </Badge>
                                    {weeklyQuestionCount > 0 && (
                                        <Badge variant="default">
                                            {weeklyQuestionCount} AI questions
                                        </Badge>
                                    )}
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {chapter.content_markdown ? (
                                <div
                                    className="prose prose-lg max-w-none"
                                    dangerouslySetInnerHTML={{
                                        __html: chapter.content_markdown,
                                    }}
                                />
                            ) : (
                                <div className="py-12 text-center text-muted-foreground">
                                    <BookOpen className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
                                    <p className="text-lg">
                                        No content available for this chapter
                                        yet.
                                    </p>
                                    <p className="text-sm">
                                        Check back later or contact your
                                        instructor.
                                    </p>
                                </div>
                            )}
                        </CardContent>
                        <CardFooter className="pt-0">
                            <div className="flex items-center justify-between">
                                {chapter.prevChapter && (
                                    <Button variant="outline" size="sm" asChild>
                                        <Link
                                            href={route(
                                                'student.chapters.show',
                                                chapter.prevChapter?.id,
                                            )}
                                        >
                                            <ChevronLeft
                                                size={14}
                                                className="mr-1"
                                            />
                                            Previous Chapter
                                        </Link>
                                    </Button>
                                )}
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Badge variant="outline">
                                        {chapter.order_index}
                                    </Badge>
                                    <Badge variant="outline">
                                        {chapter.estimated_minutes || 0} min
                                    </Badge>
                                </div>
                                {chapter.nextChapter && (
                                    <Button variant="outline" size="sm" asChild>
                                        <Link
                                            href={route(
                                                'student.chapters.show',
                                                chapter.nextChapter?.id,
                                            )}
                                        >
                                            Next Chapter
                                            <ChevronRight
                                                size={14}
                                                className="ml-1"
                                            />
                                        </Link>
                                    </Button>
                                )}
                            </div>
                        </CardFooter>
                    </Card>

                    {/* Bottom CTA */}
                    <div className="mx-auto max-w-4xl">
                        <Card className="bg-primary text-primary-foreground">
                            <CardContent className="pt-6 pb-6 text-center">
                                <h3 className="mb-2 text-xl font-semibold">
                                    Ready to practice?
                                </h3>
                                <p className="mb-4 opacity-90">
                                    Test your knowledge with {questionCount}{' '}
                                    practice questions
                                    {weeklyQuestionCount > 0
                                        ? ` or try this week's AI challenge with ${weeklyQuestionCount} fresh questions`
                                        : ''}
                                    .
                                </p>
                                <div className="flex items-center justify-center gap-3">
                                    <Button size="lg" asChild>
                                        <Link
                                            href={route(
                                                'student.exams.start-chapter',
                                                chapter.id,
                                            )}
                                        >
                                            <Target
                                                size={18}
                                                className="mr-2"
                                            />
                                            Start Practice
                                        </Link>
                                    </Button>
                                    {weeklyQuestionCount > 0 && (
                                        <Button
                                            variant="secondary"
                                            size="lg"
                                            asChild
                                        >
                                            <Link
                                                href={route(
                                                    'student.exams.start-weekly-set',
                                                    chapter.weekly_sets?.[0]
                                                        ?.id,
                                                )}
                                            >
                                                <Play
                                                    size={18}
                                                    className="mr-2"
                                                />
                                                This Week's AI Challenge
                                            </Link>
                                        </Button>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
}
