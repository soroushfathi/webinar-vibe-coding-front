"use client";

import { motion } from "framer-motion";
import { Dialog } from "../layout/Dialog";
import { Button } from "../layout/Button";

export default function Contact() {
    return (
        <section id="contact" className="space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <p className="text-sm uppercase tracking-widest text-cyan-300/80">Contact</p>
                <h2 className="text-3xl font-semibold text-white/90">Let’s build reliable AI infrastructure together.</h2>
            </motion.div>
            <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/60 backdrop-blur">
                    <p className="text-white/70">
                        AI engineer with 4 years of experience building backend platforms and applied LLM integrations.
                    </p>
                    <ul className="mt-4 space-y-2 text-sm text-white/60">
                        <li>📍 Based in Iran, timezone friendly with Europe.</li>
                        <li>🔗 Available for advisory, fractional leadership, and deep implementation.</li>
                        <li>🎯 Delivering measurable automation and intelligence workflows.</li>
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Button variant="ghost">Schedule an intro</Button>
                        <Dialog triggerLabel="Share your brief" title="What are you building?">
                            Ready when you are — send a short brief, timeline, and measurable goals.
                        </Dialog>
                    </div>
                </div>
                <form className="rounded-3xl border border-white/10 bg-gradient-to-b from-black/60 to-slate-900/40 p-6 shadow-xl shadow-black/60">
                    <div className="space-y-4">
                        <label className="block text-xs uppercase tracking-[0.3em] text-cyan-300/70">Name</label>
                        <input type="text" placeholder="Soroush" className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-3 text-sm text-white/80 outline-none focus:border-cyan-300" />
                    </div>
                    <div className="mt-4 space-y-4">
                        <label className="block text-xs uppercase tracking-[0.3em] text-cyan-300/70">Email</label>
                        <input type="email" placeholder="hi@example.com" className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-3 text-sm text-white/80 outline-none focus:border-cyan-300" />
                    </div>
                    <div className="mt-4 space-y-4">
                        <label className="block text-xs uppercase tracking-[0.3em] text-cyan-300/70">Message</label>
                        <textarea placeholder="What are you shipping?" rows={4} className="w-full rounded-xl border border-white/20 bg-black/30 px-4 py-3 text-sm text-white/80 outline-none focus:border-cyan-300"></textarea>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="mt-6 w-full rounded-2xl bg-cyan-500 px-5 py-3 text-sm uppercase tracking-widest text-white shadow-lg shadow-cyan-500/30"
                    >
                        Send message
                    </motion.button>
                </form>
            </div>
        </section>
    );
}
