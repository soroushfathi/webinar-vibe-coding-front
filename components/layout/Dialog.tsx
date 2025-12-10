"use client";

import { motion } from "framer-motion";
import { ReactNode, useState } from "react";
import { Button } from "./Button";

type DialogProps = {
    triggerLabel: string;
    title: string;
    children: ReactNode;
};

export function Dialog({ triggerLabel, title, children }: DialogProps) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button variant="outline" onClick={() => setOpen(true)}>
                {triggerLabel}
            </Button>
            {open && (
                <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-6">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="w-full max-w-xl rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/60"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-lg font-semibold text-white">{title}</p>
                            <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white">
                                Close
                            </button>
                        </div>
                        <div className="mt-4 space-y-3 text-sm text-white/70">{children}</div>
                    </motion.div>
                </div>
            )}
        </>
    );
}
