import { useEffect, useState } from 'react';
import { useForm } from '@inertiajs/react';
import { ExamPlayerComponent } from '@/Components/Exam/ExamPlayer';
import { Chapter, Question, WeeklySet } from '@/types/exam';

interface ExamPlayerPageProps {
    title: string;
    questions: Question[];
    chapter: Chapter | null;
    weeklySet: WeeklySet | null;
    timeLimit?: number | null;
}

export default function ExamPlayerPage({
    title,
    questions,
    chapter,
    weeklySet,
    timeLimit,
}: ExamPlayerPageProps) {
    const [answers, setAnswers] = useState<Record<string, any>>({});

    const { setData, post } = useForm({
        exam_id: weeklySet?.exam_id ?? chapter?.subject?.exam_id ?? '',
        chapter_id: chapter?.id ?? '',
        weekly_set_id: weeklySet?.id ?? '',
        answers: {},
        duration_seconds: 0,
    });

    // Sync answers with form
    useEffect(() => {
        setData('answers', answers);
    }, [answers, setData]);

    const handleSubmit = (allAnswers: Record<string, any>) => {
        post(route('student.exams.submit'), {
            data: {
                exam_id: weeklySet?.exam_id ?? chapter?.subject?.exam_id ?? '',
                chapter_id: chapter?.id ?? '',
                weekly_set_id: weeklySet?.id ?? '',
                answers: allAnswers,
                duration_seconds: 0,
            },
        });
    };

    return (
        <ExamPlayerComponent
            title={title}
            questions={questions}
            chapter={chapter}
            weeklySet={weeklySet}
            timeLimit={timeLimit}
            onSubmit={handleSubmit}
            onSaveProgress={(data) => setAnswers(data)}
        />
    );
}
