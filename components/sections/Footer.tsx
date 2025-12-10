"use client";

import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-white/10 py-6 text-center text-sm text-white/60">
            <p>Soroush Fathi — AI-focused engineer & founder.</p>
            <div className="mt-3 flex justify-center gap-4 text-xs uppercase tracking-[0.3em] text-white/40 sm:justify-end">
                <Link href="mailto:hi@example.com" className="hover:text-cyan-300">
                    Email
                </Link>
                <Link href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-cyan-300">
                    Twitter
                </Link>
                <Link href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-cyan-300">
                    LinkedIn
                </Link>
            </div>
        </footer>
    );
}
