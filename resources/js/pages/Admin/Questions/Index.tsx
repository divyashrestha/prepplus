import { Head } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Question {
    id: number;
    prompt_text: string;
    question_type: string;
    difficulty: string;
    status: string;
}

export default function AdminQuestionsIndex({
    questions = [],
}: {
    questions?: Question[];
}) {
    return (
        <>
            <Head title="Questions" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <h1 className="text-2xl font-semibold">Questions</h1>
                <div className="grid gap-4">
                    {questions.map((question) => (
                        <Card key={question.id}>
                            <CardHeader>
                                <CardTitle className="text-base">
                                    {question.prompt_text}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex gap-2">
                                <Badge variant="secondary">
                                    {question.question_type}
                                </Badge>
                                <Badge variant="secondary">
                                    {question.difficulty}
                                </Badge>
                                <Badge variant="secondary">
                                    {question.status}
                                </Badge>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    );
}
