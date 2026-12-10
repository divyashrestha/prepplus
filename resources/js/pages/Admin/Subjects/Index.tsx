import { Head } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Subject {
    id: number;
    title: string;
    slug: string;
    chapters_count: number;
}

export default function AdminSubjectsIndex({
    subjects = [],
}: {
    subjects?: Subject[];
}) {
    return (
        <>
            <Head title="Subjects" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <h1 className="text-2xl font-semibold">Subjects</h1>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {subjects.map((subject) => (
                        <Card key={subject.id}>
                            <CardHeader>
                                <CardTitle>{subject.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm">
                                    {subject.chapters_count} chapters
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    );
}
