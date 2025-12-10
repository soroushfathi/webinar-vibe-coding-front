"use client";

const variantStyles = {
    solid: "bg-cyan-500 text-white shadow-lg shadow-cyan-500/30 hover:bg-cyan-400 active:bg-cyan-300",
    ghost: "border border-white/30 text-white hover:bg-white/10",
    outline: "border border-white/40 text-white hover:border-cyan-300",
};

type ButtonProps<T extends React.ElementType = "button"> = {
    as?: T;
    variant?: keyof typeof variantStyles;
    className?: string;
} & Omit<React.ComponentPropsWithoutRef<T>, "className">;

export function Button<T extends React.ElementType = "button">({
    as,
    variant = "solid",
    className = "",
    ...props
}: ButtonProps<T>) {
    const Component = as || "button";

    return (
        <Component
            className={`inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold tracking-wide transition focus-visible:outline-none ${variantStyles[variant]} ${className}`}
            {...props}
        />
    );
}
