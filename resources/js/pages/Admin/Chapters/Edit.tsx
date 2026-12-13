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

interface Chapter {
    id: number;
    subject_id: number;
    title: string;
    slug: string;
    summary: string | null;
    content_markdown: string | null;
    estimated_minutes: number | null;
    order_index: number;
}

interface Props {
    chapter: Chapter;
    subjects?: any[];
}

export default function AdminChaptersEdit({ chapter, subjects = [] }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        subject_id: chapter.subject_id,
        title: chapter.title,
        slug: chapter.slug,
        summary: chapter.summary || '',
        content_markdown: chapter.content_markdown || '',
        estimated_minutes: chapter.estimated_minutes,
        order_index: chapter.order_index,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('admin.chapters.update', chapter.id));
    };

    return (
        <>
            <Head title="Edit Chapter" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-semibold">Edit Chapter</h1>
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
                            <CardTitle>Edit Chapter</CardTitle>
                            <CardDescription>
                                Update the chapter details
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
                            {processing ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}
