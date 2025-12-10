"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
    const [theme, setTheme] = useState("dark");

    useEffect(() => {
        const stored = window.localStorage.getItem("theme");
        if (stored) {
            setTheme(stored);
            document.documentElement.classList.toggle("dark", stored === "dark");
        } else {
            document.documentElement.classList.toggle("dark", true);
        }
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        document.documentElement.classList.toggle("light", theme === "light");
        window.localStorage.setItem("theme", theme);
    }, [theme]);

    return (
        <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full border border-white/30 bg-white/5 px-3 py-1 text-xs font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-300"
        >
            {theme === "dark" ? "Dark" : "Light"}
        </button>
    );
}
