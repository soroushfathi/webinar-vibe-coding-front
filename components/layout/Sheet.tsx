"use client";

import { motion } from "framer-motion";
import { ReactNode, useState } from "react";
import { Button } from "./Button";

type SheetProps = {
    triggerLabel: string;
    title: string;
    children: ReactNode;
};

export function Sheet({ triggerLabel, title, children }: SheetProps) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button variant="ghost" onClick={() => setOpen(true)}>
                {triggerLabel}
            </Button>
            {open && (
                <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 p-4" aria-modal="true" role="dialog">
                    <motion.aside
                        initial={{ y: 200, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 200, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/60 backdrop-blur"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-lg font-semibold text-white">{title}</p>
                            <button
                                onClick={() => setOpen(false)}
                                className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300"
                            >
                                Close
                            </button>
                        </div>
                        <div className="mt-4 space-y-3 text-sm text-white/70">{children}</div>
                    </motion.aside>
                </div>
            )}
        </>
    );
}
