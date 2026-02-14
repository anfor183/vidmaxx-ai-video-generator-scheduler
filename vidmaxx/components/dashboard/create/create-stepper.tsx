"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface CreateStepperProps {
    currentStep: number;
}

const steps = [
    { number: 1, title: "Niche" },
    { number: 2, title: "Language & Voice" },
    { number: 3, title: "Video Style" },
    { number: 4, title: "Background Music" },
    { number: 5, title: "Sound Effects" },
    { number: 6, title: "Review" },
];

export function CreateStepper({ currentStep }: CreateStepperProps) {
    return (
        <div className="w-full py-6">
            <div className="relative flex items-center justify-between w-full max-w-4xl mx-auto">
                {/* Progress Background Line */}
                <div className="absolute top-1/2 left-0 w-full h-1 bg-muted -z-10 -translate-y-1/2 rounded-full" />

                {/* Active Progress Line */}
                <div
                    className="absolute top-1/2 left-0 h-1 bg-primary -z-10 -translate-y-1/2 rounded-full transition-all duration-300 ease-in-out"
                    style={{
                        width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
                    }}
                />

                {steps.map((step) => {
                    const isCompleted = step.number < currentStep;
                    const isActive = step.number === currentStep;

                    return (
                        <div key={step.number} className="flex flex-col items-center gap-2 bg-background px-2">
                            <div
                                className={cn(
                                    "flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all duration-300",
                                    isActive
                                        ? "border-primary bg-primary text-primary-foreground scale-110"
                                        : isCompleted
                                            ? "border-primary bg-primary text-primary-foreground"
                                            : "border-muted-foreground/30 bg-background text-muted-foreground"
                                )}
                            >
                                {isCompleted ? <Check className="h-4 w-4" /> : step.number}
                            </div>
                            <span
                                className={cn(
                                    "text-xs font-medium absolute top-10 w-20 text-center transition-colors duration-300",
                                    isActive || isCompleted ? "text-foreground" : "text-muted-foreground"
                                )}
                            >
                                {step.title}
                            </span>
                        </div>
                    );
                })}
            </div>
            {/* Spacer for labels */}
            <div className="h-8" />
        </div>
    );
}
