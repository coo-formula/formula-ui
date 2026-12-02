import type { ReactNode } from 'react';
export declare function Meter({ value, marker, thick, tone, className }: {
    value: number;
    marker?: number;
    thick?: boolean;
    tone?: 'neutral' | 'ok' | 'crit';
    className?: string;
}): import("react").JSX.Element;
export declare function PageHeader({ title, eyebrow, actions }: {
    title?: ReactNode;
    eyebrow?: ReactNode;
    actions?: ReactNode;
}): import("react").JSX.Element;
export declare const SectionTitle: ({ children, action }: {
    children: ReactNode;
    action?: ReactNode;
}) => import("react").JSX.Element;
export declare const Panel: ({ children, className }: {
    children: ReactNode;
    className?: string;
}) => import("react").JSX.Element;
export declare const Stat: ({ value, label }: {
    value: ReactNode;
    label: ReactNode;
}) => import("react").JSX.Element;
/** Editor panel: right sheet on desktop, bottom drawer on phones (Telegram Mini App). */
export declare function EditorPanel({ open, onOpenChange, title, description, children, footer }: {
    open: boolean;
    onOpenChange: (o: boolean) => void;
    title: ReactNode;
    description?: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
}): import("react").JSX.Element;
/** «В розробці»: the section works partly; says honestly what is not ready yet. */
export declare function DevBanner({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
