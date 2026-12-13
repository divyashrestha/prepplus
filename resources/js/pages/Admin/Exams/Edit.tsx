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
import { Switch } from '@/components/ui/switch';

interface Exam {
    id: number;
    title: string;
    slug: string;
    type: string;
    description: string | null;
    auto_publish_ai: boolean;
    is_active: boolean;
}

interface Props {
    exam: Exam;
}

export default function AdminExamsEdit({ exam }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        title: exam.title,
        slug: exam.slug,
        type: exam.type,
        description: exam.description || '',
        auto_publish_ai: exam.auto_publish_ai,
        is_active: exam.is_active,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('admin.exams.update', exam.id));
    };

    return (
        <>
            <Head title="Edit Exam" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-semibold">Edit Exam</h1>
                    <Button
                        variant="outline"
                        onClick={() => window.history.back()}
                    >
                        Back to List
                    </Button>
                </div>

                <form onSubmit={submit} className="flex-1 overflow-auto">
                    <Card className="max-w-2xl">
                        <CardHeader>
                            <CardTitle>Edit Exam</CardTitle>
                            <CardDescription>
                                Update the exam details
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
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
                                <Label htmlFor="type">Type</Label>
                                <Select
                                    value={data.type}
                                    onValueChange={(value) =>
                                        setData('type', value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select exam type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="clinical">
                                            Clinical (Pharmacy, Nursing, etc.)
                                        </SelectItem>
                                        <SelectItem value="language">
                                            Language (IELTS, PTE, etc.)
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.type && (
                                    <p className="text-sm text-rose-500">
                                        {errors.type}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) =>
                                        setData('description', e.target.value)
                                    }
                                    className="min-h-[100px] w-full rounded-md border p-2 focus:ring-2 focus:ring-primary focus:outline-none"
                                />
                            </div>

                            <div className="flex items-center space-x-2">
                                <Switch
                                    id="auto_publish_ai"
                                    checked={data.auto_publish_ai}
                                    onCheckedChange={(checked) =>
                                        setData('auto_publish_ai', checked)
                                    }
                                />
                                <Label htmlFor="auto_publish_ai">
                                    Auto-publish AI generated questions
                                </Label>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Switch
                                    id="is_active"
                                    checked={data.is_active}
                                    onCheckedChange={(checked) =>
                                        setData('is_active', checked)
                                    }
                                />
                                <Label htmlFor="is_active">Active</Label>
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
