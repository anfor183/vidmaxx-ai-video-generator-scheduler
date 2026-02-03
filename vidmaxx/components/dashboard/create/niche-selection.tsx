"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check, Lock, Ghost, Zap, Moon, Lightbulb, History, Brain, TrendingUp, Smile } from "lucide-react";
import { useState } from "react";

interface Niche {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
}

const AVAILABLE_NICHES: Niche[] = [
    {
        id: "scary-stories",
        title: "Scary Stories",
        description: "Spooky tales and urban legends.",
        icon: <Ghost className="h-5 w-5 mb-2 text-purple-500" />,
    },
    {
        id: "motivational",
        title: "Motivational",
        description: "Inspiring quotes and speeches.",
        icon: <Zap className="h-5 w-5 mb-2 text-yellow-500" />,
    },
    {
        id: "bedtime-stories",
        title: "Bedtime Stories",
        description: "Calm and soothing narratives.",
        icon: <Moon className="h-5 w-5 mb-2 text-blue-500" />,
    },
    {
        id: "interesting-facts",
        title: "Interesting Facts",
        description: "Mind-blowing trivia and facts.",
        icon: <Lightbulb className="h-5 w-5 mb-2 text-amber-500" />,
    },
    {
        id: "history",
        title: "History",
        description: "Historical events and figures.",
        icon: <History className="h-5 w-5 mb-2 text-stone-500" />,
    },
    {
        id: "philosophy",
        title: "Philosophy",
        description: "Deep thoughts and stoic wisdom.",
        icon: <Brain className="h-5 w-5 mb-2 text-indigo-500" />,
    },
    {
        id: "business",
        title: "Business & Tech",
        description: "Trends from corporate and tech.",
        icon: <TrendingUp className="h-5 w-5 mb-2 text-green-500" />,
    },
    {
        id: "comedy",
        title: "Comedy Sketches",
        description: "Lighthearted fun and skits.",
        icon: <Smile className="h-5 w-5 mb-2 text-pink-500" />,
    },
];

interface NicheSelectionProps {
    onNext: () => void;
}

export function NicheSelection({ onNext }: NicheSelectionProps) {
    const [selectedNicheId, setSelectedNicheId] = useState<string | null>(null);

    const handleSelect = (id: string) => {
        setSelectedNicheId(id);
    };

    return (
        <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full">
            <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold tracking-tight">Select Your Niche</h2>
                <p className="text-muted-foreground">
                    Choose a pre-defined niche or create your own custom style.
                </p>
            </div>

            <Tabs defaultValue="available" className="w-full">
                <TabsList className="grid w-full grid-cols-2 max-w-[400px] mx-auto mb-6">
                    <TabsTrigger value="available">Available Niche</TabsTrigger>
                    <TabsTrigger value="custom">Custom Niche</TabsTrigger>
                </TabsList>

                <TabsContent value="available" className="mt-0">
                    <Card className="border-border">
                        <CardHeader className="pb-4">
                            <CardTitle className="text-lg">Choose a Category</CardTitle>
                            <CardDescription>Select one of our popular content categories to get started.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            <ScrollArea className="h-[400px] px-6 pb-6 w-full">
                                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                                    {AVAILABLE_NICHES.map((niche) => {
                                        const isSelected = selectedNicheId === niche.id;
                                        return (
                                            <div
                                                key={niche.id}
                                                onClick={() => handleSelect(niche.id)}
                                                className={cn(
                                                    "cursor-pointer rounded-xl border-2 p-3 transition-all duration-200 hover:border-primary/50 relative flex flex-col",
                                                    isSelected
                                                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                                                        : "border-border bg-card hover:bg-accent/50"
                                                )}
                                            >
                                                {isSelected && (
                                                    <div className="absolute top-2 right-2 text-primary">
                                                        <Check className="h-4 w-4" />
                                                    </div>
                                                )}
                                                <div>{niche.icon}</div>
                                                <h3 className="font-semibold text-sm mb-1">{niche.title}</h3>
                                                <p className="text-xs text-muted-foreground leading-snug line-clamp-2">
                                                    {niche.description}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="custom">
                    <Card>
                        <CardHeader>
                            <CardTitle>Custom Niche</CardTitle>
                            <CardDescription>Coming soon...</CardDescription>
                        </CardHeader>
                        <CardContent className="h-[400px] flex items-center justify-center flex-col gap-4 text-muted-foreground">
                            <Lock className="h-12 w-12 opacity-20" />
                            <p>Custom niche creation will be available in the next update.</p>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            <div className="flex justify-end pt-4">
                <Button
                    size="lg"
                    onClick={onNext}
                    disabled={!selectedNicheId}
                    className="w-full sm:w-auto min-w-[150px]"
                >
                    Continue
                </Button>
            </div>
        </div>
    );
}
