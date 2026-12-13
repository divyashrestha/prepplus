import { Head } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { route } from '@/utils/route';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

interface Question {
    id: number;
    chapter_id: number;
    chapter_topic_id: number | null;
    weekly_set_id: number | null;
    source: 'manual' | 'ai_weekly';
    question_type: string;
    passage_or_context: string | null;
    media_url: string | null;
    audio_max_plays: number | null;
    prompt_text: string;
    options: any[] | null;
    correct_answer: any;
    explanation: string;
    difficulty: string;
    status: string;
}

interface Chapter {
    id: number;
    title: string;
    subject: any;
}

interface Props {
    question: Question;
    chapter: Chapter;
    topics?: any[];
}

export default function AdminQuestionsEdit({
    question,
    chapter,
    topics = [],
}: Props) {
    const { data, setData, put, processing } = useForm({
        chapter_id: question.chapter_id,
        chapter_topic_id: question.chapter_topic_id,
        weekly_set_id: question.weekly_set_id,
        source: question.source,
        question_type: question.question_type,
        passage_or_context: question.passage_or_context || '',
        media_url: question.media_url || '',
        audio_max_plays: question.audio_max_plays,
        prompt_text: question.prompt_text,
        options: question.options || [],
        correct_answer: question.correct_answer,
        explanation: question.explanation,
        difficulty: question.difficulty,
        status: question.status,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('admin.questions.update', question.id));
    };

    return (
        <>
            <Head title="Edit Question" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-semibold">Edit Question</h1>
                    <Button
                        variant="outline"
                        onClick={() => window.history.back()}
                    >
                        Back to List
                    </Button>
                </div>

                <form onSubmit={handleSubmit} className="flex-1 overflow-auto">
                    <Card className="max-w-4xl">
                        <CardHeader>
                            <CardTitle>Edit Question</CardTitle>
                            <CardDescription>
                                Edit the question for {chapter.title}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="source">Source</Label>
                                <Select
                                    value={data.source}
                                    onValueChange={(value) =>
                                        setData('source', value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select source" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="manual">
                                            Manual
                                        </SelectItem>
                                        <SelectItem value="ai_weekly">
                                            AI Weekly
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="chapter_topic_id">
                                    Topic (Optional)
                                </Label>
                                <Select
                                    value={data.chapter_topic_id || ''}
                                    onValueChange={(value) =>
                                        setData(
                                            'chapter_topic_id',
                                            value || null,
                                        )
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select topic (optional)" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="">None</SelectItem>
                                        {topics.map((topic: any) => (
                                            <SelectItem
                                                key={topic.id}
                                                value={topic.id}
                                            >
                                                {topic.title}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="question_type">
                                    Question Type
                                </Label>
                                <Select
                                    value={data.question_type}
                                    onValueChange={(value) =>
                                        setData('question_type', value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select question type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="single_choice">
                                            Single Choice
                                        </SelectItem>
                                        <SelectItem value="multi_select">
                                            Multi Select
                                        </SelectItem>
                                        <SelectItem value="true_false">
                                            True/False
                                        </SelectItem>
                                        <SelectItem value="fill_blank">
                                            Fill in the Blank
                                        </SelectItem>
                                        <SelectItem value="passage_based">
                                            Passage Based
                                        </SelectItem>
                                        <SelectItem value="audio_prompt">
                                            Audio Prompt
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="passage_or_context">
                                    Passage / Context (Optional)
                                </Label>
                                <Textarea
                                    id="passage_or_context"
                                    value={data.passage_or_context}
                                    onChange={(e) =>
                                        setData(
                                            'passage_or_context',
                                            e.target.value,
                                        )
                                    }
                                    rows={4}
                                    placeholder="Clinical vignette, reading passage, or context..."
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="media_url">
                                    Media URL (Optional)
                                </Label>
                                <input
                                    type="url"
                                    id="media_url"
                                    value={data.media_url}
                                    onChange={(e) =>
                                        setData('media_url', e.target.value)
                                    }
                                    placeholder="https://example.com/image.png or audio.mp3"
                                    className="w-full rounded-md border p-2 focus:ring-2 focus:ring-primary focus:outline-none"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="audio_max_plays">
                                    Audio Max Plays
                                </Label>
                                <input
                                    type="number"
                                    id="audio_max_plays"
                                    value={data.audio_max_plays}
                                    onChange={(e) =>
                                        setData(
                                            'audio_max_plays',
                                            parseInt(e.target.value) || null,
                                        )
                                    }
                                    min={1}
                                    max={10}
                                    className="w-full rounded-md border p-2 focus:ring-2 focus:ring-primary focus:outline-none"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="prompt_text">
                                    Question Text
                                </Label>
                                <Textarea
                                    id="prompt_text"
                                    value={data.prompt_text}
                                    onChange={(e) =>
                                        setData('prompt_text', e.target.value)
                                    }
                                    rows={3}
                                    placeholder="Enter the question text..."
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Options</Label>
                                <div className="space-y-2">
                                    {data.options.map(
                                        (option: any, index: number) => (
                                            <div
                                                key={index}
                                                className="flex gap-2"
                                            >
                                                <Input
                                                    value={option.id}
                                                    onChange={(e) => {
                                                        const newOptions = [
                                                            ...data.options,
                                                        ];
                                                        newOptions[index] = {
                                                            ...newOptions[
                                                                index
                                                            ],
                                                            id: e.target.value,
                                                        };
                                                        setData(
                                                            'options',
                                                            newOptions,
                                                        );
                                                    }}
                                                    placeholder="ID (A, B, C...)"
                                                    className="w-16"
                                                />
                                                <Input
                                                    value={option.text}
                                                    onChange={(e) => {
                                                        const newOptions = [
                                                            ...data.options,
                                                        ];
                                                        newOptions[index] = {
                                                            ...newOptions[
                                                                index
                                                            ],
                                                            text: e.target
                                                                .value,
                                                        };
                                                        setData(
                                                            'options',
                                                            newOptions,
                                                        );
                                                    }}
                                                    placeholder="Option text"
                                                    className="flex-1"
                                                />
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Correct Answer</Label>
                                <div className="space-y-2">
                                    <div className="space-y-2">
                                        <Label>
                                            Selected IDs (comma separated)
                                        </Label>
                                        <input
                                            type="text"
                                            value={
                                                data.correct_answer?.selected_ids?.join(
                                                    ', ',
                                                ) || ''
                                            }
                                            onChange={(e) =>
                                                setData('correct_answer', {
                                                    ...data.correct_answer,
                                                    selected_ids: e.target.value
                                                        .split(',')
                                                        .map((v: string) =>
                                                            v.trim(),
                                                        )
                                                        .filter(Boolean),
                                                    accepted_values: null,
                                                    case_sensitive: null,
                                                })
                                            }
                                            placeholder="A, B, C..."
                                            className="w-full rounded-md border p-2 focus:ring-2 focus:ring-primary focus:outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="explanation">Explanation</Label>
                                <Textarea
                                    id="explanation"
                                    value={data.explanation}
                                    onChange={(e) =>
                                        setData('explanation', e.target.value)
                                    }
                                    rows={4}
                                    placeholder="Explain why the correct answer is correct and why distractors are incorrect..."
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="difficulty">Difficulty</Label>
                                <Select
                                    value={data.difficulty}
                                    onValueChange={(value) =>
                                        setData('difficulty', value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select difficulty" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="easy">
                                            Easy
                                        </SelectItem>
                                        <SelectItem value="medium">
                                            Medium
                                        </SelectItem>
                                        <SelectItem value="hard">
                                            Hard
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="status">Status</Label>
                                <Select
                                    value={data.status}
                                    onValueChange={(value) =>
                                        setData('status', value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="draft">
                                            Draft
                                        </SelectItem>
                                        <SelectItem value="published">
                                            Published
                                        </SelectItem>
                                        <SelectItem value="archived">
                                            Archived
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => window.history.back()}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}
