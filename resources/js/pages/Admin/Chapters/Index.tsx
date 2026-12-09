import { Head } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Chapter {
    id: number;
    title: string;
    slug: string;
    estimated_minutes: number | null;
    questions_count: number;
}

export default function AdminChaptersIndex({
    chapters = [],
}: {
    chapters?: Chapter[];
}) {
    return (
        <>
            <Head title="Chapters" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <h1 className="text-2xl font-semibold">Chapters</h1>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {chapters.map((chapter) => (
                        <Card key={chapter.id}>
                            <CardHeader>
                                <CardTitle>{chapter.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm">
                                    {chapter.questions_count} questions
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    );
}
