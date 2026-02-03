import Link from "next/link";
import { Twitter, Instagram, Youtube, Linkedin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-zinc-950 pt-16 pb-8 transition-colors duration-300">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="size-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                                <span className="text-white font-bold text-xl">V</span>
                            </div>
                            <span className="text-xl font-bold text-slate-900 dark:text-white">VidMaxx</span>
                        </div>
                        <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed">
                            The #1 AI-powered video creation and scheduling platform for modern creators.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-slate-600 dark:text-zinc-400">
                            <li><Link href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Pricing</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Integration</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Changelog</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-slate-600 dark:text-zinc-400">
                            <li><Link href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Careers</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Blog</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-slate-600 dark:text-zinc-400">
                            <li><Link href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Cookie Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-200 dark:border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-slate-500 dark:text-zinc-500 text-sm">
                        © {new Date().getFullYear()} VidMaxx Inc. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link href="#" className="text-slate-400 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white transition-colors"><Twitter className="size-5" /></Link>
                        <Link href="#" className="text-slate-400 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white transition-colors"><Instagram className="size-5" /></Link>
                        <Link href="#" className="text-slate-400 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white transition-colors"><Youtube className="size-5" /></Link>
                        <Link href="#" className="text-slate-400 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white transition-colors"><Linkedin className="size-5" /></Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
