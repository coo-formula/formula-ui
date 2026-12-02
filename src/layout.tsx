import type { ReactNode } from 'react'
import { cn } from './utils'
import { useIsMobile } from './use-mobile'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from './ui/sheet'
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from './ui/drawer'

/* ---------- meters ---------- */
export function Meter({ value, marker, thick, tone = 'neutral', className }: { value: number; marker?: number; thick?: boolean; tone?: 'neutral' | 'ok' | 'crit'; className?: string }) {
  const fill = tone === 'ok' ? 'bg-ok' : tone === 'crit' ? 'bg-crit' : 'bg-foreground/80'
  return (
    <div className={cn('relative w-full rounded-full bg-white/[0.08]', thick ? 'h-1.5' : 'h-1', className)}>
      <div className={cn('h-full rounded-full', fill)} style={{ width: `${Math.max(0, Math.min(1, value)) * 100}%` }} />
      {marker != null && <span className="absolute -top-1 -bottom-1 w-0.5 rounded bg-brand" style={{ left: `${marker * 100}%` }} />}
    </div>
  )
}

/* ---------- layout ---------- */
export function PageHeader({ title, eyebrow, actions }: { title?: ReactNode; eyebrow?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {eyebrow && <div className="mb-1 text-xs font-medium text-muted-foreground">{eyebrow}</div>}
        {title && <h1 className="font-heading text-[22px] leading-tight font-bold tracking-tight">{title}</h1>}
      </div>
      {actions && <div className="flex max-w-full min-w-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}
export const SectionTitle = ({ children, action }: { children: ReactNode; action?: ReactNode }) => (
  <div className="mt-8 mb-3 flex items-center justify-between gap-2 text-[11px] font-medium tracking-[0.06em] text-muted-foreground uppercase">{children}{action}</div>
)
export const Panel = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn('rounded-xl border border-border bg-card p-4', className)}>{children}</div>
)
export const Stat = ({ value, label }: { value: ReactNode; label: ReactNode }) => (
  <div><div className="num text-xl font-semibold">{value}</div><div className="text-xs text-muted-foreground">{label}</div></div>
)

/** Editor panel: right sheet on desktop, bottom drawer on phones (Telegram Mini App). */
export function EditorPanel({ open, onOpenChange, title, description, children, footer }: {
  open: boolean; onOpenChange: (o: boolean) => void; title: ReactNode; description?: ReactNode; children: ReactNode; footer?: ReactNode
}) {
  const mobile = useIsMobile()
  if (mobile) return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="max-h-[90vh]">
        <DrawerHeader className="text-left"><DrawerTitle>{title}</DrawerTitle>{description && <DrawerDescription>{description}</DrawerDescription>}</DrawerHeader>
        <div className="overflow-y-auto px-4 pb-4">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-border p-4">{footer}</div>}
      </DrawerContent>
    </Drawer>
  )
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full gap-0 sm:max-w-[520px]">
        <SheetHeader className="border-b border-border"><SheetTitle>{title}</SheetTitle>{description && <SheetDescription>{description}</SheetDescription>}</SheetHeader>
        <div className="flex-1 overflow-y-auto p-4">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-border p-4">{footer}</div>}
      </SheetContent>
    </Sheet>
  )
}

/** «В розробці»: the section works partly; says honestly what is not ready yet. */
export function DevBanner({ children }: { children: ReactNode }) {
  return (
    <div role="note" className="mb-5 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm">
      <span className="mt-0.5 shrink-0 rounded-full border border-warn/40 px-2 py-0.5 text-[11px] font-medium text-warn">В розробці</span>
      <span className="text-muted-foreground">{children}</span>
    </div>
  )
}
