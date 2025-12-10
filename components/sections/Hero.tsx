"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sheet } from "../layout/Sheet";

export default function Hero() {
    return (
        <section className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900 via-slate-950 to-black shadow-2xl shadow-black/60 p-8 sm:p-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
            >
                <p className="text-sm uppercase tracking-widest text-cyan-300/80">
                    AI-Focused Software Engineer
                </p>
                <h1 className="text-4xl font-bold sm:text-5xl">Soroush Fathi</h1>
                <p className="text-lg text-white/70">
                    AI-focused engineer specializing in backend, devops, and applied LLMs.
                </p>
                <p className="text-base text-white/60">
                    Building reliable, data-driven software that bridges practical engineering with modern AI technologies.
                </p>
                {/* TODO: Replace this hero content with a custom illustration or personal media asset. */}
                <div className="flex flex-wrap gap-4">
                    <Link
                        href="#contact"
                        className="rounded-full border border-cyan-400/60 px-8 py-3 text-sm uppercase tracking-wide text-white transition hover:border-cyan-300 hover:bg-cyan-500/20"
                    >
                        Book a call
                    </Link>
                    <Link
                        href="#projects"
                        className="rounded-full border border-white/20 px-8 py-3 text-sm uppercase tracking-wide text-white/60 transition hover:text-white hover:border-cyan-400"
                    >
                        Explore Projects
                    </Link>
                    <Sheet triggerLabel="View approach" title="Strategic AI systems">
                        <p>Designs AI-first backends with monitoring, automation, and conversational intelligence.</p>
                        <ul className="mt-3 space-y-2 text-sm text-white/70">
                            <li>▹ FastAPI + Celery + Redis pipelines</li>
                            <li>▹ LLM orchestration and observability</li>
                            <li>▹ Metrics and dashboards that keep teams accountable</li>
                        </ul>
                    </Sheet>
                </div>
            </motion.div>
        </section>
    );
}
