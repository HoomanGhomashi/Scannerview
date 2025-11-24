import "../../styles/ui/Button.css";
import React from "react";

type ButtonProps = {
    children: React.ReactNode;
    variant?: "primary" | "secondary";
    fullWidth?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
    children,
    variant = "primary",
    fullWidth = false,
    ...props
}: ButtonProps) {
    return (
        <button
            {...props}
            className={`ui-button ${variant} ${fullWidth ? "full" : ""}`}
        >
            {children}
        </button>
    );
}
