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

interface Subject {
    id: number;
    title: string;
}

interface Props {
    subjects?: Subject[];
}

export default function AdminChaptersCreate({ subjects = [] }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        subject_id: '',
        title: '',
        slug: '',
        summary: '',
        content_markdown: '',
        estimated_minutes: null,
        order_index: 0,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.subjects.chapters.store', data.subject_id));
    };

    return (
        <>
            <Head title="Create Chapter" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-semibold">Create Chapter</h1>
                    <Button
                        variant="outline"
                        onClick={() => window.history.back()}
                    >
                        Back to List
                    </Button>
                </div>

                <form onSubmit={submit} className="flex-1 overflow-auto">
                    <Card className="max-w-3xl">
                        <CardHeader>
                            <CardTitle>Create Chapter</CardTitle>
                            <CardDescription>
                                Enter the details for the new chapter
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="subject_id">Subject</Label>
                                <Select
                                    value={data.subject_id}
                                    onValueChange={(value) =>
                                        setData('subject_id', value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select subject" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {subjects.map((subject: any) => (
                                            <SelectItem
                                                key={subject.id}
                                                value={subject.id}
                                            >
                                                {subject.title}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.subject_id && (
                                    <p className="text-sm text-rose-500">
                                        {errors.subject_id}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData('title', e.target.value)
                                    }
                                    placeholder="e.g., Antihypertensive Therapy"
                                    required
                                />
                                {errors.title && (
                                    <p className="text-sm text-rose-500">
                                        {errors.title}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="slug">Slug</Label>
                                <Input
                                    id="slug"
                                    value={data.slug}
                                    onChange={(e) =>
                                        setData(
                                            'slug',
                                            e.target.value
                                                .toLowerCase()
                                                .replace(/\s+/g, '-'),
                                        )
                                    }
                                    placeholder="e.g., antihypertensive-therapy"
                                    required
                                />
                                {errors.slug && (
                                    <p className="text-sm text-rose-500">
                                        {errors.slug}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="summary">Summary</Label>
                                <Textarea
                                    id="summary"
                                    value={data.summary}
                                    onChange={(e) =>
                                        setData('summary', e.target.value)
                                    }
                                    rows={3}
                                    placeholder="Brief chapter overview"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="content_markdown">
                                    Content (Markdown)
                                </Label>
                                <Textarea
                                    id="content_markdown"
                                    value={data.content_markdown}
                                    onChange={(e) =>
                                        setData(
                                            'content_markdown',
                                            e.target.value,
                                        )
                                    }
                                    rows={15}
                                    className="font-mono text-sm"
                                    placeholder="# Chapter Title\n\n## Section\n\nContent here..."
                                />
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="estimated_minutes">
                                        Estimated Minutes
                                    </Label>
                                    <Input
                                        id="estimated_minutes"
                                        type="number"
                                        value={data.estimated_minutes}
                                        onChange={(e) =>
                                            setData(
                                                'estimated_minutes',
                                                parseInt(e.target.value) ||
                                                    null,
                                            )
                                        }
                                        min={0}
                                        placeholder="e.g., 25"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="order_index">
                                        Order Index
                                    </Label>
                                    <Input
                                        id="order_index"
                                        type="number"
                                        value={data.order_index}
                                        onChange={(e) =>
                                            setData(
                                                'order_index',
                                                parseInt(e.target.value) || 0,
                                            )
                                        }
                                        min={0}
                                    />
                                </div>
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
                            {processing ? 'Creating...' : 'Create Chapter'}
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}
