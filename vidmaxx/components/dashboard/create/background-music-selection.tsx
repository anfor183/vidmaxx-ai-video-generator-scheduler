"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Play, Pause, Music } from "lucide-react";
import { BackgroundMusic } from "@/lib/data";
import { cn } from "@/lib/utils";

interface BackgroundMusicSelectionProps {
    onNext: () => void;
    onBack: () => void;
}

export function BackgroundMusicSelection({
    onNext,
    onBack,
}: BackgroundMusicSelectionProps) {
    const [selectedMusic, setSelectedMusic] = useState<string[]>([]);
    const [playingMusic, setPlayingMusic] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const toggleMusicSelection = (path: string) => {
        setSelectedMusic((prev) =>
            prev.includes(path)
                ? prev.filter((item) => item !== path)
                : [...prev, path]
        );
    };

    const togglePlay = (path: string) => {
        if (playingMusic === path) {
            audioRef.current?.pause();
            setPlayingMusic(null);
        } else {
            if (audioRef.current) {
                audioRef.current.pause();
            }
            const audio = new Audio(path);
            audioRef.current = audio;
            audio.play();
            setPlayingMusic(path);

            audio.onended = () => {
                setPlayingMusic(null);
            };
        }
    };

    return (
        <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col gap-2 text-center">
                <h2 className="text-2xl font-bold">Choose Background Music</h2>
                <p className="text-muted-foreground">
                    Select one or more tracks for your video series.
                </p>
            </div>

            <div className="grid gap-4">
                {BackgroundMusic.map((music) => {
                    const isSelected = selectedMusic.includes(music.path);
                    const isPlaying = playingMusic === music.path;

                    return (
                        <Card
                            key={music.path}
                            className={cn(
                                "p-4 flex items-center justify-between transition-all duration-200 hover:border-primary/50 cursor-pointer",
                                isSelected ? "border-primary bg-primary/5 shadow-sm" : ""
                            )}
                            onClick={() => toggleMusicSelection(music.path)}
                        >
                            <div className="flex items-center gap-4">
                                <Checkbox
                                    checked={isSelected}
                                    onCheckedChange={() => toggleMusicSelection(music.path)}
                                    className="data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                                />
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                                        <Music className="h-5 w-5 text-muted-foreground" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-medium">{music.name}</span>
                                        <span className="text-xs text-muted-foreground truncate max-w-[200px] md:max-w-md">
                                            {music.originalUrl ? "Original Source Available" : "Local File"}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <Button
                                variant="ghost"
                                size="icon"
                                className="rounded-full h-10 w-10 hover:bg-primary/10 hover:text-primary transition-colors"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    togglePlay(music.path);
                                }}
                            >
                                {isPlaying ? (
                                    <Pause className="h-5 w-5 fill-current" />
                                ) : (
                                    <Play className="h-5 w-5 ml-0.5 fill-current" />
                                )}
                            </Button>
                        </Card>
                    );
                })}
            </div>

            <div className="flex items-center justify-between mt-8 pt-4 border-t">
                <Button variant="outline" onClick={onBack} size="lg">
                    Back
                </Button>
                <Button
                    onClick={onNext}
                    disabled={selectedMusic.length === 0}
                    size="lg"
                    className="min-w-[120px]"
                >
                    Continue
                </Button>
            </div>
        </div>
    );
}
