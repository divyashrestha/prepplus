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

interface Exam {
    id: number;
    title: string;
}

interface Props {
    exams?: Exam[];
}

export default function AdminSubjectsCreate({ exams = [] }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        exam_id: '',
        title: '',
        slug: '',
        order_index: 0,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.exams.subjects.store', data.exam_id));
    };

    return (
        <>
            <Head title="Create Subject" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-semibold">Create Subject</h1>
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
                            <CardTitle>Create Subject</CardTitle>
                            <CardDescription>
                                Enter the details for the new subject
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="exam_id">Exam</Label>
                                <Select
                                    value={data.exam_id}
                                    onValueChange={(value) =>
                                        setData('exam_id', value)
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select exam" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {exams.map((exam: any) => (
                                            <SelectItem
                                                key={exam.id}
                                                value={exam.id}
                                            >
                                                {exam.title}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.exam_id && (
                                    <p className="text-sm text-rose-500">
                                        {errors.exam_id}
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
                                    placeholder="e.g., Pharmacology"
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
                                    placeholder="e.g., pharmacology"
                                    required
                                />
                                {errors.slug && (
                                    <p className="text-sm text-rose-500">
                                        {errors.slug}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="order_index">Order Index</Label>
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
                            {processing ? 'Creating...' : 'Create Subject'}
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}
