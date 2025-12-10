"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { ReactNode } from "react";

type CardProps = HTMLMotionProps<"div"> & {
    accent?: string;
    children?: ReactNode;
};

export function Card({ accent = "from-cyan-500/30 via-transparent to-slate-900/40", className = "", children, ...props }: CardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b ${accent} p-6 shadow-2xl shadow-black/60/50 backdrop-blur ${className}`}
            {...props}
        >
            {children}
            <div className="pointer-events-none absolute inset-0 rounded-3xl border border-white/5 opacity-0 transition group-hover:opacity-100" aria-hidden />
        </motion.div>
    );
}
