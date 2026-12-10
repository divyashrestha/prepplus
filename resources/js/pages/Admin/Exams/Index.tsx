import { Head } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Exam {
    id: number;
    title: string;
    slug: string;
    type: string;
    is_active: boolean;
    subjects_count: number;
    weekly_sets_count: number;
}

export default function AdminExamsIndex({ exams = [] }: { exams?: Exam[] }) {
    return (
        <>
            <Head title="Exams" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <h1 className="text-2xl font-semibold">Exams</h1>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {exams.map((exam) => (
                        <Card key={exam.id}>
                            <CardHeader>
                                <CardTitle>{exam.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground capitalize">
                                    {exam.type}
                                </p>
                                <p className="text-sm">
                                    {exam.subjects_count} subjects
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    );
}
