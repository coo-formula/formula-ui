import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { DotsThreeOutline, SidebarSimple } from '@phosphor-icons/react';
import { cn } from './utils';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from './ui/drawer';
const activeFor = (it, path) => it.to === '/' ? path === '/' : [it.to, ...(it.also ?? [])].some(t => path === t || path.startsWith(t + '/'));
const RAIL_KEY = 'fui.rail';
/** The Formula app frame: sidebar (collapses to an icon rail with «[»), tabs above the page, phone bottom bar.
 *  `name` is the app's wordmark, `logo` an <img>; `extra` sits above the user line (e.g. a sync label). */
export function AppShell({ name, logo, items, bottom = [], tabs, user, extra, banner, children }) {
    const [rail, setRail] = useState(() => { const v = localStorage.getItem(RAIL_KEY); return v ? v === '1' : innerWidth < 1200; });
    const toggleRail = () => setRail(r => { localStorage.setItem(RAIL_KEY, r ? '0' : '1'); return !r; });
    const [more, setMore] = useState(false);
    const loc = useLocation();
    useEffect(() => { setMore(false); window.scrollTo(0, 0); }, [loc.pathname]);
    useEffect(() => {
        const onKey = (e) => {
            const t = e.target;
            if (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable || e.ctrlKey || e.metaKey)
                return;
            if (e.key === '[' || e.key === 'х') {
                e.preventDefault();
                toggleRail();
            }
        };
        addEventListener('keydown', onKey);
        return () => removeEventListener('keydown', onKey);
    }, []);
    const link = (it, compact = false, icon = false) => {
        const on = activeFor(it, loc.pathname);
        return (_jsxs(NavLink, { to: it.to, end: it.to === '/', title: icon ? it.label : undefined, "aria-label": icon ? it.label : undefined, className: cn('relative flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium transition-colors', on ? 'bg-white/[0.08] text-foreground' : 'text-muted-foreground hover:bg-white/[0.04] hover:text-foreground/90', compact && 'py-3', icon && 'justify-center'), children: [_jsx(it.icon, { size: 18, weight: on ? 'fill' : 'regular', className: "shrink-0" }), icon ? !!it.count && _jsx("span", { className: "num absolute top-0.5 right-0.5 text-[10px] leading-none text-faint", children: it.count })
                    : _jsx("span", { className: "min-w-0 truncate", children: it.label }), !icon && !!it.count && _jsx("span", { className: "num ml-auto text-[11px] text-faint", children: it.count })] }, it.to));
    };
    const phone = items.slice(0, 4), rest = [...items.slice(4), ...bottom];
    return (_jsxs("div", { className: cn('min-h-svh md:grid', rail ? 'md:grid-cols-[60px_1fr]' : 'md:grid-cols-[232px_1fr]'), children: [_jsxs("aside", { className: cn('sticky top-0 hidden h-svh flex-col gap-0.5 overflow-y-auto border-r [scrollbar-width:none] border-border py-4 md:flex', rail ? 'px-2' : 'px-3'), children: [_jsxs("div", { className: cn('flex items-center gap-2 pb-4', rail ? 'justify-center' : 'px-2'), children: [logo, !rail && _jsx("b", { className: "font-heading text-xs tracking-wide uppercase", children: name })] }), items.map(it => link(it, false, rail)), _jsx("div", { className: "flex-1" }), !rail && extra, bottom.map(it => link(it, false, rail)), user && _jsx("div", { className: cn('flex items-center gap-2 py-2 text-[13px] text-muted-foreground', rail ? 'justify-center' : 'px-2'), children: user }), _jsxs("button", { onClick: toggleRail, title: rail ? 'Розгорнути меню ([)' : 'Згорнути меню ([)', "aria-label": rail ? 'Розгорнути меню' : 'Згорнути меню', className: cn('flex items-center gap-3 rounded-lg py-2 text-sm text-faint hover:bg-white/[0.04] hover:text-foreground', rail ? 'justify-center' : 'px-2'), children: [_jsx(SidebarSimple, { size: 18, className: "shrink-0" }), !rail && 'Згорнути'] })] }), _jsxs("main", { className: "@container min-w-0 px-4 pt-4 pb-[calc(88px+env(safe-area-inset-bottom))] md:px-8 md:py-6", children: [banner, tabs && (_jsx("nav", { className: "mb-4 flex gap-1 overflow-x-auto", children: tabs.map(t => (_jsxs(NavLink, { to: t.to, end: true, className: ({ isActive }) => cn('flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors', isActive ? 'bg-white/[0.08] text-foreground' : 'text-muted-foreground hover:bg-white/[0.04] hover:text-foreground'), children: [t.label, !!t.count && _jsx("span", { className: "num text-[11px] text-faint", children: t.count })] }, t.to))) })), children] }), _jsxs("nav", { className: "fixed inset-x-0 bottom-0 z-20 flex border-t border-border bg-background/90 px-1 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden", children: [phone.map(it => (_jsxs(NavLink, { to: it.to, end: it.to === '/', className: cn('flex min-w-0 flex-1 flex-col items-center gap-0.5 py-1 text-[10px] font-medium', activeFor(it, loc.pathname) ? 'text-foreground' : 'text-faint'), children: [_jsx(it.icon, { size: 22, weight: activeFor(it, loc.pathname) ? 'fill' : 'regular' }), _jsx("span", { className: "max-w-full truncate", children: it.label })] }, it.to))), rest.length > 0 && _jsxs("button", { onClick: () => setMore(true), className: "flex flex-1 flex-col items-center gap-0.5 py-1 text-[10px] font-medium text-faint", children: [_jsx(DotsThreeOutline, { size: 22 }), "\u0429\u0435"] })] }), _jsx(Drawer, { open: more, onOpenChange: setMore, children: _jsxs(DrawerContent, { children: [_jsx(DrawerHeader, { className: "text-left", children: _jsx(DrawerTitle, { children: "\u0420\u043E\u0437\u0434\u0456\u043B\u0438" }) }), _jsx("div", { className: "grid gap-0.5 px-3 pb-6", children: rest.map(it => link(it, true)) })] }) })] }));
}
