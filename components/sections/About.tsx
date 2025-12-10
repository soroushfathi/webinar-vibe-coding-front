"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-black/40 backdrop-blur">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
            >
                <p className="text-sm uppercase tracking-widest text-cyan-300/80">
                    About
                </p>
                <h2 className="text-3xl font-semibold text-white/90">
                    Bridging Practical Engineering with Applied AI.
                </h2>
                <p className="text-base text-white/70">
                    AI-focused software engineer with four years of experience, specializing in backend,
                    DevOps, and applied large language models. I design and deploy scalable backend systems
                    with AI-powered workflows for conversational intelligence and automation.
                </p>
                <p className="text-base text-white/60">
                    I run independent projects and collaborate with startups that want to ship faster,
                    simplify complexity, and get real results from AI instead of buzzwords.
                </p>
                <p className="text-base text-white/60">
                    Based in Iran, working with teams across Europe and beyond.
                </p>
            </motion.div>
        </section>
    );
}
