import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from './utils';
import { useIsMobile } from './use-mobile';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from './ui/sheet';
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from './ui/drawer';
/* ---------- meters ---------- */
export function Meter({ value, marker, thick, tone = 'neutral', className }) {
    const fill = tone === 'ok' ? 'bg-ok' : tone === 'crit' ? 'bg-crit' : 'bg-foreground/80';
    return (_jsxs("div", { className: cn('relative w-full rounded-full bg-white/[0.08]', thick ? 'h-1.5' : 'h-1', className), children: [_jsx("div", { className: cn('h-full rounded-full', fill), style: { width: `${Math.max(0, Math.min(1, value)) * 100}%` } }), marker != null && _jsx("span", { className: "absolute -top-1 -bottom-1 w-0.5 rounded bg-brand", style: { left: `${marker * 100}%` } })] }));
}
/* ---------- layout ---------- */
export function PageHeader({ title, eyebrow, actions }) {
    return (_jsxs("div", { className: "mb-6 flex flex-wrap items-end justify-between gap-4", children: [_jsxs("div", { className: "min-w-0", children: [eyebrow && _jsx("div", { className: "mb-1 text-xs font-medium text-muted-foreground", children: eyebrow }), title && _jsx("h1", { className: "font-heading text-[22px] leading-tight font-bold tracking-tight", children: title })] }), actions && _jsx("div", { className: "flex max-w-full min-w-0 flex-wrap items-center gap-2", children: actions })] }));
}
export const SectionTitle = ({ children, action }) => (_jsxs("div", { className: "mt-8 mb-3 flex items-center justify-between gap-2 text-[11px] font-medium tracking-[0.06em] text-muted-foreground uppercase", children: [children, action] }));
export const Panel = ({ children, className }) => (_jsx("div", { className: cn('rounded-xl border border-border bg-card p-4', className), children: children }));
export const Stat = ({ value, label }) => (_jsxs("div", { children: [_jsx("div", { className: "num text-xl font-semibold", children: value }), _jsx("div", { className: "text-xs text-muted-foreground", children: label })] }));
/** Editor panel: right sheet on desktop, bottom drawer on phones (Telegram Mini App). */
export function EditorPanel({ open, onOpenChange, title, description, children, footer }) {
    const mobile = useIsMobile();
    if (mobile)
        return (_jsx(Drawer, { open: open, onOpenChange: onOpenChange, children: _jsxs(DrawerContent, { className: "max-h-[90vh]", children: [_jsxs(DrawerHeader, { className: "text-left", children: [_jsx(DrawerTitle, { children: title }), description && _jsx(DrawerDescription, { children: description })] }), _jsx("div", { className: "overflow-y-auto px-4 pb-4", children: children }), footer && _jsx("div", { className: "flex justify-end gap-2 border-t border-border p-4", children: footer })] }) }));
    return (_jsx(Sheet, { open: open, onOpenChange: onOpenChange, children: _jsxs(SheetContent, { side: "right", className: "w-full gap-0 sm:max-w-[520px]", children: [_jsxs(SheetHeader, { className: "border-b border-border", children: [_jsx(SheetTitle, { children: title }), description && _jsx(SheetDescription, { children: description })] }), _jsx("div", { className: "flex-1 overflow-y-auto p-4", children: children }), footer && _jsx("div", { className: "flex justify-end gap-2 border-t border-border p-4", children: footer })] }) }));
}
/** «В розробці»: the section works partly; says honestly what is not ready yet. */
export function DevBanner({ children }) {
    return (_jsxs("div", { role: "note", className: "mb-5 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm", children: [_jsx("span", { className: "mt-0.5 shrink-0 rounded-full border border-warn/40 px-2 py-0.5 text-[11px] font-medium text-warn", children: "\u0412 \u0440\u043E\u0437\u0440\u043E\u0431\u0446\u0456" }), _jsx("span", { className: "text-muted-foreground", children: children })] }));
}
