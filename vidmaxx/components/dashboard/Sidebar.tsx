"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
    Video,
    Clapperboard,
    BookOpen,
    CreditCard,
    Settings,
    Sparkles,
    User,
    Plus
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const routes = [
    {
        label: "Series",
        icon: Video,
        href: "/dashboard/series",
        color: "text-sky-500",
    },
    {
        label: "Videos",
        icon: Clapperboard,
        href: "/dashboard/videos",
        color: "text-violet-500",
    },
    {
        label: "Guides",
        icon: BookOpen,
        href: "/dashboard/guides",
        color: "text-pink-700",
    },
    {
        label: "Billing",
        icon: CreditCard,
        href: "/dashboard/billing",
        color: "text-orange-700",
    },
    {
        label: "Settings",
        icon: Settings,
        href: "/dashboard/settings",
    },
]

export function DashboardSidebar() {
    const pathname = usePathname()

    return (
        <div className="space-y-4 py-4 flex flex-col h-full bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white border-r border-slate-200 dark:border-slate-800">
            <div className="px-3 py-2 flex-1">
                <Link href="/dashboard" className="flex items-center pl-3 mb-10">
                    <div className="relative w-8 h-8 mr-4">
                        <Image
                            fill
                            alt="Logo"
                            src="/logo.png"
                        />
                    </div>
                    <h1 className="text-2xl font-bold">
                        VidMaxx
                    </h1>
                </Link>

                <div className="px-3 mb-8">
                    <Link href="/dashboard/create">
                        <Button className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-md transition-all hover:scale-[1.02]">
                            <Plus className="w-4 h-4 mr-2" />
                            Create New Series
                        </Button>
                    </Link>
                </div>

                <div className="space-y-1">
                    {routes.map((route) => (
                        <Link
                            key={route.href}
                            href={route.href}
                            className={cn(
                                "text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-primary hover:bg-slate-200/50 dark:hover:bg-white/10 rounded-lg transition-all",
                                pathname === route.href ? "bg-slate-200/50 dark:bg-white/10 text-primary" : "text-zinc-500 dark:text-zinc-400"
                            )}
                        >
                            <div className="flex items-center flex-1">
                                <route.icon className={cn("h-5 w-5 mr-3", route.color)} />
                                <span className="text-base">{route.label}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="px-3 py-2 border-t border-slate-200 dark:border-slate-800">
                <div className="space-y-1">
                    <Link
                        href="/dashboard/upgrade"
                        className="text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-primary hover:bg-slate-200/50 dark:hover:bg-white/10 rounded-lg transition-all text-zinc-500 dark:text-zinc-400"
                    >
                        <div className="flex items-center flex-1">
                            <Sparkles className="h-5 w-5 mr-3 text-yellow-500" />
                            <span className="text-base">Upgrade Plan</span>
                        </div>
                    </Link>
                    <Link
                        href="/dashboard/profile"
                        className="text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-primary hover:bg-slate-200/50 dark:hover:bg-white/10 rounded-lg transition-all text-zinc-500 dark:text-zinc-400"
                    >
                        <div className="flex items-center flex-1">
                            <User className="h-5 w-5 mr-3 text-blue-500" />
                            <span className="text-base">Profile Settings</span>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}
