import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { SignedIn, SignedOut, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-purple-500/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300 mb-8 backdrop-blur-md">
                    <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                    New: AI auto-scheduler 2.0 is live
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
                    Create Viral <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">AI Shorts</span>
                    <br /> in Seconds
                </h1>

                <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
                    The ultimate AI video generator and scheduler for YouTube Shorts, Instagram Reels, and TikTok.
                    Automate your growth with just one click.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <SignedOut>
                        <SignUpButton mode="modal">
                            <Button size="lg" className="h-12 px-8 text-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 border-0 shadow-lg shadow-indigo-500/20">
                                Start Generating Free <ArrowRight className="ml-2 size-5" />
                            </Button>
                        </SignUpButton>
                    </SignedOut>
                    <SignedIn>
                        <Link href="/dashboard">
                            <Button size="lg" className="h-12 px-8 text-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 border-0 shadow-lg shadow-indigo-500/20">
                                Go to Dashboard <ArrowRight className="ml-2 size-5" />
                            </Button>
                        </Link>
                    </SignedIn>
                    <Button size="lg" variant="outline" className="h-12 px-8 text-lg border-white/20 hover:bg-white/5 text-white">
                        <Play className="mr-2 size-5 fill-current" /> Watch Demo
                    </Button>
                </div>

                {/* Placeholder for Video/Dashboard preview */}
                <div className="mt-20 relative mx-auto max-w-5xl rounded-xl border border-white/10 bg-white/5 p-2 backdrop-blur-sm shadow-2xl">
                    <div className="aspect-video rounded-lg bg-gradient-to-br from-zinc-900 to-black overflow-hidden relative">
                        <div className="absolute inset-0 flex items-center justify-center text-zinc-700">
                            App Dashboard Preview
                        </div>
                        {/* Decorative elements resembling UI */}
                        <div className="absolute top-4 left-4 right-4 h-12 bg-white/5 rounded flex items-center px-4 gap-2">
                            <div className="size-3 rounded-full bg-red-500/50"></div>
                            <div className="size-3 rounded-full bg-yellow-500/50"></div>
                            <div className="size-3 rounded-full bg-green-500/50"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
