import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Volume2, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AudioPromptPlayerProps {
    src: string;
    maxPlays?: number | null;
    disabled?: boolean;
    className?: string;
}

export function AudioPromptPlayer({
    src,
    maxPlays = null,
    disabled = false,
    className,
}: AudioPromptPlayerProps) {
    const [playsUsed, setPlaysUsed] = useState(0);
    const [canPlay, setCanPlay] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const handleLoadedMetadata = () => setDuration(audio.duration);
        const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
        const handleEnded = () => {
            setIsPlaying(false);
            if (maxPlays && playsUsed >= maxPlays) {
                setCanPlay(false);
            }
        };
        const handleError = () => {
            setIsPlaying(false);
            console.error('Audio playback error');
        };

        audio.addEventListener('loadedmetadata', handleLoadedMetadata);
        audio.addEventListener('timeupdate', handleTimeUpdate);
        audio.addEventListener('ended', handleEnded);
        audio.addEventListener('error', handleError);

        return () => {
            audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
            audio.removeEventListener('timeupdate', handleTimeUpdate);
            audio.removeEventListener('ended', handleEnded);
            audio.removeEventListener('error', handleError);
        };
    }, [playsUsed, maxPlays]);

    const handlePlayPause = () => {
        const audio = audioRef.current;
        if (!audio || !canPlay || disabled) return;

        if (isPlaying) {
            audio.pause();
            setIsPlaying(false);
        } else {
            if (maxPlays && playsUsed >= maxPlays) return;
            audio
                .play()
                .then(() => {
                    setIsPlaying(true);
                    setPlaysUsed((prev) => prev + 1);
                })
                .catch(() => {
                    setIsPlaying(false);
                });
        }
    };

    const handleReplay = () => {
        const audio = audioRef.current;
        if (!audio || disabled) return;

        audio.currentTime = 0;
        if (maxPlays && playsUsed >= maxPlays) return;
        audio
            .play()
            .then(() => {
                setIsPlaying(true);
                setPlaysUsed((prev) => prev + 1);
            })
            .catch(() => {});
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

    return (
        <div className={cn('space-y-2', className)}>
            <div className="flex items-center gap-4">
                <Button
                    variant={canPlay ? 'outline' : 'secondary'}
                    size="lg"
                    onClick={
                        canPlay
                            ? isPlaying
                                ? handlePlayPause
                                : handlePlayPause
                            : handleReplay
                    }
                    disabled={
                        disabled ||
                        (!canPlay && maxPlays && playsUsed >= (maxPlays || 0))
                    }
                    className="flex flex-1 items-center justify-center gap-2"
                >
                    {isPlaying ? (
                        <>
                            <span className="animate-spin">⏸</span>
                            <span>Pause</span>
                        </>
                    ) : canPlay ? (
                        <>
                            <Volume2 size={20} />
                            <span>Play Audio</span>
                        </>
                    ) : (
                        <>
                            <RotateCcw size={20} />
                            <span>Replay</span>
                        </>
                    )}
                </Button>

                {maxPlays !== null && (
                    <div className="flex items-center gap-2">
                        <Badge variant={canPlay ? 'secondary' : 'destructive'}>
                            {canPlay
                                ? `Plays: ${playsUsed} / ${maxPlays}`
                                : 'No plays remaining'}
                        </Badge>
                        {canPlay && playsUsed > 0 && (
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={handleReplay}
                                disabled={disabled}
                                aria-label="Replay from start"
                            >
                                <RotateCcw size={16} />
                            </Button>
                        )}
                    </div>
                )}
            </div>

            <div className="relative h-2 overflow-hidden rounded-full bg-muted">
                <div
                    className={cn(
                        'h-full rounded-full bg-primary transition-all duration-100',
                        isPlaying ? 'animate-pulse' : '',
                    )}
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="flex justify-between text-xs text-muted-foreground">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
            </div>

            <audio ref={audioRef} src={src} preload="metadata" />
        </div>
    );
}

export default AudioPromptPlayer;
