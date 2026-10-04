import type {ReactNode} from "react";

export default function Eyebrow({children}: {children: ReactNode}) {
    return (
        <p className="inline-flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.25em] text-accent-soft">
            <span aria-hidden="true" className="h-px w-8 bg-linear-to-r from-transparent to-accent-soft"/>
            {children}
        </p>
    );
}
