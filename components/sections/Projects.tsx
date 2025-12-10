"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/lib/data";
import { Card } from "../layout/Card";

export default function Projects() {
    return (
        <section id="projects" className="space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <p className="text-sm uppercase tracking-widest text-cyan-300/80">Projects</p>
                <h2 className="text-3xl font-semibold text-white/90">Modern automation and AI toolkits.</h2>
            </motion.div>
            <div className="grid gap-6 md:grid-cols-3">
                {projects.map((project) => (
                    <Card key={project.name} className="min-h-[260px]">
                        <div className="flex items-center justify-between">
                            <span className="rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-widest text-white/70">
                                {project.status}
                            </span>
                            <Link
                                href={project.link || "#"}
                                target="_blank"
                                rel="noreferrer"
                                className="text-xs uppercase tracking-widest text-cyan-300 hover:text-cyan-200"
                            >
                                Visit
                            </Link>
                        </div>
                        <h3 className="mt-3 text-2xl font-semibold text-white">{project.name}</h3>
                        <p className="mt-2 text-sm text-white/70">{project.description}</p>
                        <div className="mt-4 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.2em] text-white/60">
                            {project.tags.map((tag) => (
                                <span key={tag} className="rounded-full border border-white/10 px-3 py-1">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    );
}
