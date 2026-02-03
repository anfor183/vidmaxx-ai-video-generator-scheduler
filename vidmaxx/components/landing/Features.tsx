import { Wand2, CalendarClock, Mail, Share2 } from "lucide-react";

const features = [
    {
        icon: Wand2,
        title: "AI Video Generation",
        description: "Transform text scripts into engaging short-form videos with realistic AI avatars and voiceovers instantly.",
        gradient: "from-pink-500 to-rose-500",
    },
    {
        icon: CalendarClock,
        title: "Multi-Platform Scheduling",
        description: "Auto-post your content to YouTube Shorts, Instagram Reels, and TikTok at the optimal times for maximum reach.",
        gradient: "from-indigo-500 to-blue-500",
    },
    {
        icon: Mail,
        title: "Email Notifications",
        description: "Stay updated with instant email alerts when your videos are generated, published, or go viral.",
        gradient: "from-orange-500 to-amber-500",
    },
    {
        icon: Share2,
        title: "Cross-Channel Analytics",
        description: "Track performance across all platforms in one unified dashboard to understand what content works best.",
        gradient: "from-green-500 to-emerald-500",
    }
];

export default function Features() {
    return (
        <section id="features" className="py-24 bg-zinc-50 dark:bg-black/50 transition-colors duration-300">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-900 dark:text-white">Everything you need to <span className="text-indigo-500">go viral</span></h2>
                    <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                        Stop spending hours editing. Let our AI handle the creation and distribution while you focus on ideas.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="group p-6 rounded-2xl bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/10 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-300 shadow-sm hover:shadow-md">
                            <div className={`size-12 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                <feature.icon className="text-white size-6" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-zinc-900 dark:text-zinc-100">{feature.title}</h3>
                            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
