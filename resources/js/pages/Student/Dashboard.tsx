import { Head } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function StudentDashboard({
    _exams = [],
    dashboardData = {},
    _recentAttempts = [],
    _weeklySet = null,
}: {
    _exams?: any[];
    dashboardData?: any;
    _recentAttempts?: any[];
    _weeklySet?: any;
}) {
    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <h1 className="text-2xl font-semibold">Student Dashboard</h1>
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>Chapters Studied</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold">
                                {dashboardData.chapters_studied ?? 0}
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Average Accuracy</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold">
                                {dashboardData.average_accuracy ?? 0}%
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Total Attempts</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-bold">
                                {dashboardData.total_attempts ?? 0}
                            </p>
                        </CardContent>
                    </Card>
                </div>
                {_weeklySet && (
                    <Card>
                        <CardHeader>
                            <CardTitle>This Week's Challenge</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>{_weeklySet.title}</p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    );
}
