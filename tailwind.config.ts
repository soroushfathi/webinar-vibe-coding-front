import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
        "./node_modules/@shadcn/ui/**/*.{ts,tsx}",
    ],
    theme: {
        extend: {},
    },
    darkMode: "class",
    plugins: [],
};

export default config;
