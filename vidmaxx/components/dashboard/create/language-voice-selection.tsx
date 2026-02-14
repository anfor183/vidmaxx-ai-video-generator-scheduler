"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Check, Play, Square, Mic, Globe } from "lucide-react";
import { Language, DeepgramVoices, FonadalabVoices } from "@/lib/data";

interface LanguageVoiceSelectionProps {
    onNext: () => void;
    onBack: () => void;
}

export function LanguageVoiceSelection({ onNext, onBack }: LanguageVoiceSelectionProps) {
    const [selectedLang, setSelectedLang] = useState<typeof Language[0] | null>(null);
    const [selectedVoice, setSelectedVoice] = useState<typeof DeepgramVoices[0] | typeof FonadalabVoices[0] | null>(null);
    const [playingPreview, setPlayingPreview] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Stop audio when component unmounts
    useEffect(() => {
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    const handleLanguageSelect = (lang: typeof Language[0]) => {
        setSelectedLang(lang);
        setSelectedVoice(null); // Reset voice when language changes
    };

    const handleVoiceSelect = (voice: typeof DeepgramVoices[0] | typeof FonadalabVoices[0]) => {
        setSelectedVoice(voice);
    };

    const togglePreview = (e: React.MouseEvent, previewFile: string) => {
        e.stopPropagation(); // Prevent card selection when clicking play

        if (playingPreview === previewFile) {
            // Stop playing
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
            setPlayingPreview(null);
        } else {
            // Stop previous if any
            if (audioRef.current) {
                audioRef.current.pause();
            }

            // Start new
            const audio = new Audio(`/voice/${previewFile}`);
            audioRef.current = audio;

            audio.play().catch(err => {
                console.error("Failed to play audio:", err);
                // Could verify if file exists or show toast error
            });

            setPlayingPreview(previewFile);

            audio.onended = () => {
                setPlayingPreview(null);
                audioRef.current = null;
            };
        }
    };

    // Filter voices based on selected language
    const currentVoices = selectedLang
        ? (selectedLang.modelName === "deepgram" ? DeepgramVoices : FonadalabVoices)
        : [];

    return (
        <div className="flex flex-col gap-8 max-w-5xl mx-auto w-full pb-8">
            <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold tracking-tight">Language & Voice</h2>
                <p className="text-muted-foreground">
                    Select the language for your video and choose a voice narrator.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                {/* Language Selection */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 pb-2 border-b">
                        <Globe className="h-5 w-5 text-primary" />
                        <h3 className="font-semibold text-lg">1. Select Language</h3>
                    </div>

                    <ScrollArea className="h-[400px] pr-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {Language.map((lang) => {
                                const isSelected = selectedLang?.language === lang.language;
                                return (
                                    <div
                                        key={lang.language}
                                        onClick={() => handleLanguageSelect(lang)}
                                        className={cn(
                                            "cursor-pointer rounded-lg border p-3 flex items-center gap-3 transition-all hover:bg-accent/50",
                                            isSelected
                                                ? "border-primary bg-primary/5 ring-1 ring-primary"
                                                : "border-border bg-card"
                                        )}
                                    >
                                        <span className="text-2xl">{lang.countryFlag}</span>
                                        <div className="flex-1">
                                            <div className="font-medium">{lang.language}</div>
                                            <div className="text-xs text-muted-foreground">{lang.modelName}</div>
                                        </div>
                                        {isSelected && <Check className="h-4 w-4 text-primary" />}
                                    </div>
                                );
                            })}
                        </div>
                    </ScrollArea>
                </div>

                {/* Voice Selection */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 pb-2 border-b">
                        <Mic className="h-5 w-5 text-primary" />
                        <h3 className="font-semibold text-lg">2. Select Voice</h3>
                    </div>

                    {!selectedLang ? (
                        <div className="h-[400px] flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed rounded-xl bg-muted/20">
                            <Globe className="h-10 w-10 mb-2 opacity-20" />
                            <p>Please select a language first</p>
                        </div>
                    ) : (
                        <ScrollArea className="h-[400px] pr-4">
                            <div className="grid grid-cols-1 gap-3">
                                {currentVoices.map((voice) => {
                                    const isSelected = selectedVoice?.modelName === voice.modelName;
                                    const isPlaying = playingPreview === voice.preview;

                                    return (
                                        <div
                                            key={voice.modelName}
                                            onClick={() => handleVoiceSelect(voice)}
                                            className={cn(
                                                "cursor-pointer rounded-lg border p-3 flex items-center gap-4 transition-all hover:bg-accent/50 group",
                                                isSelected
                                                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                                                    : "border-border bg-card"
                                            )}
                                        >
                                            <Button
                                                size="icon"
                                                variant={isPlaying ? "destructive" : "secondary"}
                                                className="h-10 w-10 shrink-0 rounded-full"
                                                onClick={(e) => togglePreview(e, voice.preview)}
                                            >
                                                {isPlaying ? (
                                                    <Square className="h-4 w-4 fill-current" />
                                                ) : (
                                                    <Play className="h-4 w-4 fill-current ml-0.5" />
                                                )}
                                            </Button>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-medium truncate capitalize">
                                                        {voice.modelName.replace(/_/g, " ").replace(/-/g, " ")}
                                                    </span>
                                                    <span className={cn(
                                                        "text-[10px] px-1.5 py-0.5 rounded-full uppercase tracking-wider font-semibold",
                                                        voice.gender === "male"
                                                            ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                                                            : "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400"
                                                    )}>
                                                        {voice.gender}
                                                    </span>
                                                </div>
                                                <div className="text-xs text-muted-foreground truncate opacity-70">
                                                    {voice.model} model
                                                </div>
                                            </div>

                                            {isSelected && <Check className="h-5 w-5 text-primary" />}
                                        </div>
                                    );
                                })}
                                {currentVoices.length === 0 && (
                                    <div className="text-center py-10 text-muted-foreground">
                                        No voices available for this language yet.
                                    </div>
                                )}
                            </div>
                        </ScrollArea>
                    )}
                </div>
            </div>

            <div className="flex justify-between pt-8 border-t mt-4">
                <Button
                    variant="outline"
                    size="lg"
                    onClick={onBack}
                    className="w-full sm:w-auto min-w-[100px]"
                >
                    Back
                </Button>
                <Button
                    size="lg"
                    onClick={onNext}
                    disabled={!selectedLang || !selectedVoice}
                    className="w-full sm:w-auto min-w-[150px]"
                >
                    Continue
                </Button>
            </div>
        </div>
    );
}
