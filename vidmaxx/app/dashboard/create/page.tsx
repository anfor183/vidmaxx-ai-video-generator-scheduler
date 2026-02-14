"use client";

import { useState } from "react";
import { CreateStepper } from "@/components/dashboard/create/create-stepper";
import { NicheSelection } from "@/components/dashboard/create/niche-selection";
import { LanguageVoiceSelection } from "@/components/dashboard/create/language-voice-selection";
import { VideoStyleSelection } from "@/components/dashboard/create/video-style-selection";
import { BackgroundMusicSelection } from "@/components/dashboard/create/background-music-selection";

export default function CreateSeriesPage() {
    const [step, setStep] = useState(1);

    const nextStep = () => {
        setStep((prev) => Math.min(prev + 1, 6));
    };

    const prevStep = () => {
        setStep((prev) => Math.max(prev - 1, 1));
    }

    return (
        <div className="h-full p-4 md:p-8 max-w-7xl mx-auto w-full">
            <div className="flex flex-col gap-8">
                {/* Header */}
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">
                        Create New Series
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Follow the steps below to configure and generate your automated video series.
                    </p>
                </div>

                {/* Stepper */}
                <CreateStepper currentStep={step} />

                {/* Step Content */}
                <div className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {step === 1 && <NicheSelection onNext={nextStep} />}

                    {step === 2 && (
                        <LanguageVoiceSelection onNext={nextStep} onBack={prevStep} />
                    )}

                    {step === 3 && (
                        <VideoStyleSelection onNext={nextStep} onBack={prevStep} />
                    )}

                    {step === 4 && (
                        <BackgroundMusicSelection onNext={nextStep} onBack={prevStep} />
                    )}

                    {step > 4 && (
                        <div className="flex flex-col items-center justify-center min-h-[400px] border-2 border-dashed rounded-xl bg-slate-50 dark:bg-slate-900/50">
                            <div className="text-center space-y-4">
                                <h3 className="text-2xl font-semibold">Step {step} - Coming Soon</h3>
                                <p className="text-muted-foreground">
                                    We are currently implementing the content generation flows.
                                </p>
                                <button
                                    onClick={prevStep}
                                    className="text-primary underline hover:text-primary/80 transition-colors"
                                >
                                    Go Back to Previous Step
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
