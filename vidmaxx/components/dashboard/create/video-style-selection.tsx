"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { VideoStyles } from "@/lib/data";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Check, Info, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

interface VideoStyleSelectionProps {
    onNext: () => void;
    onBack: () => void;
}

export function VideoStyleSelection({
    onNext,
    onBack,
}: VideoStyleSelectionProps) {
    const [selectedStyleId, setSelectedStyleId] = useState<string | null>(null);
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: false,
        align: "center",
        containScroll: "trimSnaps",
    });

    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);

    const onSelect = useCallback((api: any) => {
        setCanScrollPrev(api.canScrollPrev());
        setCanScrollNext(api.canScrollNext());
    }, []);

    useEffect(() => {
        if (!emblaApi) return;
        onSelect(emblaApi);
        emblaApi.on("select", onSelect);
        emblaApi.on("reInit", onSelect);
    }, [emblaApi, onSelect]);

    const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

    const handleSelect = (id: string) => {
        setSelectedStyleId(id);
    };

    return (
        <div className="flex flex-col gap-8 w-full max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold tracking-tight">Choose Video Style</h2>
                <p className="text-muted-foreground">
                    Select a visual style for your generated shorts.
                </p>
            </div>

            <div className="relative w-full px-4 md:px-12">
                {/* Carousel Navigation Buttons */}
                <Button
                    variant="outline"
                    size="icon"
                    className={cn(
                        "absolute left-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full border-2 bg-background/80 backdrop-blur-sm shadow-md transition-opacity duration-200",
                        !canScrollPrev && "opacity-0 pointer-events-none"
                    )}
                    onClick={scrollPrev}
                >
                    <ChevronLeft className="h-5 w-5" />
                </Button>

                <Button
                    variant="outline"
                    size="icon"
                    className={cn(
                        "absolute right-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full border-2 bg-background/80 backdrop-blur-sm shadow-md transition-opacity duration-200",
                        !canScrollNext && "opacity-0 pointer-events-none"
                    )}
                    onClick={scrollNext}
                >
                    <ChevronRight className="h-5 w-5" />
                </Button>

                {/* Carousel Container */}
                <div className="overflow-hidden py-4" ref={emblaRef}>
                    <div className="flex touch-pan-y -ml-4">
                        {VideoStyles.map((style) => {
                            const isSelected = selectedStyleId === style.id;

                            return (
                                <div
                                    key={style.id}
                                    className="flex-[0_0_50%] min-w-0 pl-4 sm:flex-[0_0_33.333%] md:flex-[0_0_25%] lg:flex-[0_0_20%]"
                                >
                                    <div
                                        onClick={() => handleSelect(style.id)}
                                        className={cn(
                                            "group relative cursor-pointer overflow-hidden rounded-2xl border-2 transition-all duration-300 ease-out transform",
                                            isSelected
                                                ? "border-primary ring-4 ring-primary/20 scale-105 shadow-xl z-10"
                                                : "border-transparent bg-muted/20 hover:border-primary/50 hover:scale-[1.02] hover:shadow-lg opacity-80 hover:opacity-100"
                                        )}
                                        style={{
                                            aspectRatio: "9/16",
                                        }}
                                    >
                                        <Image
                                            src={style.image}
                                            alt={style.name}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                                            priority
                                        />

                                        {/* Gradient Overlay */}
                                        <div className={cn(
                                            "absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-300",
                                            isSelected ? "opacity-90" : "opacity-60 group-hover:opacity-80"
                                        )} />

                                        {/* Selection Checkmark */}
                                        {isSelected && (
                                            <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg animate-in zoom-in spin-in-180 duration-300">
                                                <Check className="h-5 w-5" />
                                            </div>
                                        )}

                                        {/* Label */}
                                        <div className="absolute bottom-4 left-0 w-full px-2 text-center">
                                            <span className={cn(
                                                "inline-block rounded-full px-3 py-1 text-sm font-semibold tracking-wide backdrop-blur-md transition-all duration-300",
                                                isSelected
                                                    ? "bg-primary text-primary-foreground shadow-lg scale-110"
                                                    : "bg-black/40 text-white border border-white/20 group-hover:bg-black/60"
                                            )}>
                                                {style.name}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="flex items-start gap-3 text-sm text-muted-foreground bg-accent/30 p-4 rounded-xl border border-border/50 max-w-3xl mx-auto">
                <Info className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <p>
                    Select a style that matches your niche. The visual style controls the color palette, pacing, and overall aesthetic of your generated videos.
                </p>
            </div>

            <div className="flex items-center justify-between pt-8 border-t mt-4">
                <Button variant="ghost" onClick={onBack} size="lg" className="hover:bg-accent/50">
                    Back
                </Button>
                <Button
                    onClick={onNext}
                    disabled={!selectedStyleId}
                    size="lg"
                    className="min-w-[140px] shadow-lg shadow-primary/20"
                >
                    Continue
                </Button>
            </div>
        </div>
    );
}
