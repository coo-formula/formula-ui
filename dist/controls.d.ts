import { type ComponentProps } from 'react';
/** Inline editing: local draft, commit on blur / Enter, Esc reverts. */
export declare const INLINE = "w-full min-w-0 rounded-md bg-transparent px-2 py-1 outline-none transition-colors placeholder:text-faint hover:bg-white/[0.04] focus:bg-white/[0.06] focus-visible:ring-1 focus-visible:ring-ring disabled:hover:bg-transparent";
export type InlineProps = {
    value: string;
    onCommit: (v: string) => void;
    multiline?: boolean;
} & Omit<ComponentProps<'input'>, 'value' | 'onChange'>;
export declare function Inline({ value, onCommit, multiline, className, ...rest }: InlineProps): import("react").JSX.Element;
/** '1 234,5' → 1234.5; anything else → null. */
export declare const parseNum: (v: unknown) => number | null;
/** Number cell: thousands with spaces (200 000). Empty input commits null when `clearable`, otherwise keeps the old value. */
export declare function NumInline({ value, onCommit, clearable, className, ...rest }: {
    value: number | null | undefined;
    onCommit: (n: number | null) => void;
    clearable?: boolean;
} & Omit<InlineProps, 'value' | 'onCommit'>): import("react").JSX.Element;
/** ISO date stored ('2026-11-23'), dd.mm.yyyy shown (dd.mm when `short`); the native date picker opens on click. */
export declare function DateField({ value, onChange, className, disabled, short, placeholder }: {
    value?: string | null;
    onChange: (v: string | null) => void;
    className?: string;
    disabled?: boolean;
    short?: boolean;
    placeholder?: string;
}): import("react").JSX.Element;
