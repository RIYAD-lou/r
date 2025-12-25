import { cn } from "../lib/utils";
import type { ReactNode } from "react";

interface SectionProps {
    id?: string;
    className?: string;
    children: ReactNode;
    noContainer?: boolean;
}

export function Section({ id, className, children, noContainer = false }: SectionProps) {
    return (
        <section
            id={id}
            className={cn(
                "py-16 md:py-24 relative overflow-hidden",
                className
            )}
        >
            <div className={cn(
                noContainer ? "" : "container mx-auto px-4 md:px-6",
                "relative z-10"
            )}>
                {children}
            </div>
        </section>
    );
}
