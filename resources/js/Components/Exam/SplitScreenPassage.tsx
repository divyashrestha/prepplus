import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';

interface SplitScreenPassageProps {
    content: string;
    title?: string;
    className?: string;
}

export function SplitScreenPassage({
    content,
    title = 'Passage',
    className,
}: SplitScreenPassageProps) {
    const [fontSize, setFontSize] = useState(16);

    return (
        <Card className={className}>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle>{title}</CardTitle>
                    <div className="flex items-center gap-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                                setFontSize((prev) => Math.max(12, prev - 1))
                            }
                            aria-label="Decrease font size"
                        >
                            <Minus size={16} />
                        </Button>
                        <span className="w-10 text-center text-sm">
                            {fontSize}px
                        </span>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                                setFontSize((prev) => Math.min(24, prev + 1))
                            }
                            aria-label="Increase font size"
                        >
                            <Plus size={16} />
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="h-full">
                <ScrollArea className="h-full">
                    <div
                        className="prose prose-sm max-w-none p-2"
                        style={{ fontSize: `${fontSize}px` }}
                        dangerouslySetInnerHTML={{ __html: content }}
                    />
                </ScrollArea>
            </CardContent>
        </Card>
    );
}
