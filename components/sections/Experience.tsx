"use client";

import { motion } from "framer-motion";
import { experiences } from "@/lib/data";
import { Card } from "../layout/Card";

export default function Experience() {
    return (
        <section id="experience" className="space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <p className="text-sm uppercase tracking-widest text-cyan-300/80">Experience</p>
                <h2 className="text-3xl font-semibold text-white/90">
                    Delivery, automation, and LLM integration.
                </h2>
            </motion.div>
            <div className="grid gap-6 md:grid-cols-2">
                {experiences.map((experience) => (
                    <Card key={experience.company} className="min-h-[260px]">
                        <p className="text-xs uppercase tracking-widest text-white/50">
                            {experience.timeframe}
                        </p>
                        <h3 className="mt-2 text-2xl font-semibold text-white">{experience.role}</h3>
                        <p className="text-sm text-cyan-300">{experience.company}</p>
                        <p className="mt-3 text-sm text-white/70">{experience.summary}</p>
                        <ul className="mt-4 space-y-2 text-sm text-white/60">
                            {experience.highlights.map((highlight) => (
                                <li key={highlight}>▹ {highlight}</li>
                            ))}
                        </ul>
                    </Card>
                ))}
            </div>
        </section>
    );
}
