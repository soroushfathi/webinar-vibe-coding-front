"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "./Button";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
];

export function Navbar() {
    return (
        <motion.nav
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="sticky top-0 z-30 w-full border-b border-white/10 bg-black/50 backdrop-blur"
        >
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-sm font-medium">
                <Link href="/" className="text-lg font-semibold tracking-tight text-white">
                    Soroush Fathi
                </Link>
                <div className="hidden items-center gap-4 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="rounded-full px-3 py-1 text-xs uppercase tracking-widest text-white/70 transition hover:text-white"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    <Button variant="ghost" as="a" href="#contact">
                        Work together
                    </Button>
                </div>
            </div>
        </motion.nav>
    );
}
