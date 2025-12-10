"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

export default function Skills() {
    return (
        <section id="skills" className="space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <p className="text-sm uppercase tracking-widest text-cyan-300/80">Skills</p>
                <h2 className="text-3xl font-semibold text-white/90">Depth across AI, tooling and infrastructure.</h2>
            </motion.div>
            <div className="grid gap-6 md:grid-cols-2">
                {skills.map((skill) => (
                    <motion.div
                        key={skill.category}
                        whileHover={{ translateY: -4 }}
                        className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/40 backdrop-blur"
                    >
                        <p className="text-xs uppercase tracking-widest text-cyan-300/80">
                            {skill.category}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2 text-sm text-white/70">
                            {skill.items.map((item) => (
                                <span key={item} className="rounded-full bg-white/5 px-3 py-1 text-[13px] text-white/70">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
