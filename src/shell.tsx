import { useEffect, useState, type ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { DotsThreeOutline, SidebarSimple, type Icon } from '@phosphor-icons/react'
import { cn } from './utils'
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from './ui/drawer'

export type NavItem = { to: string; label: string; icon: Icon; count?: number; also?: string[] }
export type NavTab = { to: string; label: string; count?: number }

const activeFor = (it: NavItem, path: string) => it.to === '/' ? path === '/' : [it.to, ...(it.also ?? [])].some(t => path === t || path.startsWith(t + '/'))
const RAIL_KEY = 'fui.rail'

/** The Formula app frame: sidebar (collapses to an icon rail with «[»), tabs above the page, phone bottom bar.
 *  `name` is the app's wordmark, `logo` an <img>; `extra` sits above the user line (e.g. a sync label). */
export function AppShell({ name, logo, items, bottom = [], tabs, user, extra, banner, children }: {
  name: string; logo?: ReactNode; items: NavItem[]; bottom?: NavItem[]; tabs?: NavTab[]
  user?: ReactNode; extra?: ReactNode; banner?: ReactNode; children: ReactNode
}) {
  const [rail, setRail] = useState(() => { const v = localStorage.getItem(RAIL_KEY); return v ? v === '1' : innerWidth < 1200 })
  const toggleRail = () => setRail(r => { localStorage.setItem(RAIL_KEY, r ? '0' : '1'); return !r })
  const [more, setMore] = useState(false)
  const loc = useLocation()
  useEffect(() => { setMore(false); window.scrollTo(0, 0) }, [loc.pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable || e.ctrlKey || e.metaKey) return
      if (e.key === '[' || e.key === 'х') { e.preventDefault(); toggleRail() }
    }
    addEventListener('keydown', onKey); return () => removeEventListener('keydown', onKey)
  }, [])

  const link = (it: NavItem, compact = false, icon = false) => {
    const on = activeFor(it, loc.pathname)
    return (
      <NavLink key={it.to} to={it.to} end={it.to === '/'} title={icon ? it.label : undefined} aria-label={icon ? it.label : undefined} className={cn(
        'relative flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium transition-colors',
        on ? 'bg-white/[0.08] text-foreground' : 'text-muted-foreground hover:bg-white/[0.04] hover:text-foreground/90', compact && 'py-3', icon && 'justify-center')}>
        <it.icon size={18} weight={on ? 'fill' : 'regular'} className="shrink-0" />
        {icon ? !!it.count && <span className="num absolute top-0.5 right-0.5 text-[10px] leading-none text-faint">{it.count}</span>
          : <span className="min-w-0 truncate">{it.label}</span>}
        {!icon && !!it.count && <span className="num ml-auto text-[11px] text-faint">{it.count}</span>}
      </NavLink>
    )
  }
  const phone = items.slice(0, 4), rest = [...items.slice(4), ...bottom]

  return (
    <div className={cn('min-h-svh md:grid', rail ? 'md:grid-cols-[60px_1fr]' : 'md:grid-cols-[232px_1fr]')}>
      <aside className={cn('sticky top-0 hidden h-svh flex-col gap-0.5 overflow-y-auto border-r [scrollbar-width:none] border-border py-4 md:flex', rail ? 'px-2' : 'px-3')}>
        <div className={cn('flex items-center gap-2 pb-4', rail ? 'justify-center' : 'px-2')}>
          {logo}{!rail && <b className="font-heading text-xs tracking-wide uppercase">{name}</b>}
        </div>
        {items.map(it => link(it, false, rail))}
        <div className="flex-1" />
        {!rail && extra}
        {bottom.map(it => link(it, false, rail))}
        {user && <div className={cn('flex items-center gap-2 py-2 text-[13px] text-muted-foreground', rail ? 'justify-center' : 'px-2')}>{user}</div>}
        <button onClick={toggleRail} title={rail ? 'Розгорнути меню ([)' : 'Згорнути меню ([)'} aria-label={rail ? 'Розгорнути меню' : 'Згорнути меню'}
          className={cn('flex items-center gap-3 rounded-lg py-2 text-sm text-faint hover:bg-white/[0.04] hover:text-foreground', rail ? 'justify-center' : 'px-2')}>
          <SidebarSimple size={18} className="shrink-0" />{!rail && 'Згорнути'}
        </button>
      </aside>

      <main className="@container min-w-0 px-4 pt-4 pb-[calc(88px+env(safe-area-inset-bottom))] md:px-8 md:py-6">
        {banner}
        {tabs && (
          <nav className="mb-4 flex gap-1 overflow-x-auto">
            {tabs.map(t => (
              <NavLink key={t.to} to={t.to} end className={({ isActive }) => cn('flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                isActive ? 'bg-white/[0.08] text-foreground' : 'text-muted-foreground hover:bg-white/[0.04] hover:text-foreground')}>
                {t.label}{!!t.count && <span className="num text-[11px] text-faint">{t.count}</span>}
              </NavLink>
            ))}
          </nav>
        )}
        {children}
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-20 flex border-t border-border bg-background/90 px-1 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        {phone.map(it => (
          <NavLink key={it.to} to={it.to} end={it.to === '/'} className={cn('flex min-w-0 flex-1 flex-col items-center gap-0.5 py-1 text-[10px] font-medium', activeFor(it, loc.pathname) ? 'text-foreground' : 'text-faint')}>
            <it.icon size={22} weight={activeFor(it, loc.pathname) ? 'fill' : 'regular'} /><span className="max-w-full truncate">{it.label}</span>
          </NavLink>
        ))}
        {rest.length > 0 && <button onClick={() => setMore(true)} className="flex flex-1 flex-col items-center gap-0.5 py-1 text-[10px] font-medium text-faint"><DotsThreeOutline size={22} />Ще</button>}
      </nav>
      <Drawer open={more} onOpenChange={setMore}>
        <DrawerContent>
          <DrawerHeader className="text-left"><DrawerTitle>Розділи</DrawerTitle></DrawerHeader>
          <div className="grid gap-0.5 px-3 pb-6">{rest.map(it => link(it, true))}</div>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
