import { useEffect, useRef, useState, type ComponentProps, type KeyboardEvent } from 'react'
import { cn } from './utils'

/** Inline editing: local draft, commit on blur / Enter, Esc reverts. */
export const INLINE = 'w-full min-w-0 rounded-md bg-transparent px-2 py-1 outline-none transition-colors placeholder:text-faint hover:bg-white/[0.04] focus:bg-white/[0.06] focus-visible:ring-1 focus-visible:ring-ring disabled:hover:bg-transparent'

export type InlineProps = { value: string; onCommit: (v: string) => void; multiline?: boolean } & Omit<ComponentProps<'input'>, 'value' | 'onChange'>
export function Inline({ value, onCommit, multiline, className, ...rest }: InlineProps) {
  const [v, setV] = useState(value), skip = useRef(false)
  useEffect(() => setV(value), [value])
  const common = {
    value: v,
    className: cn(INLINE, multiline && 'resize-none [field-sizing:content]', className),
    onChange: (e: { target: { value: string } }) => setV(e.target.value),
    onBlur: () => { if (skip.current) { skip.current = false; return } if (v !== value) onCommit(v) },
    onKeyDown: (e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && (!multiline || e.metaKey || e.ctrlKey)) { e.preventDefault(); e.currentTarget.blur() }
      if (e.key === 'Escape') { skip.current = true; setV(value); e.currentTarget.blur() }
    },
  }
  if (multiline) return <textarea rows={1} {...common} placeholder={rest.placeholder} disabled={rest.disabled} aria-label={rest['aria-label']} />
  return <input {...rest} {...common} />
}

/** '1 234,5' → 1234.5; anything else → null. */
export const parseNum = (v: unknown) => { const n = parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); return Number.isNaN(n) ? null : n }

/** Number cell: thousands with spaces (200 000). Empty input commits null when `clearable`, otherwise keeps the old value. */
export function NumInline({ value, onCommit, clearable, className, ...rest }: { value: number | null | undefined; onCommit: (n: number | null) => void; clearable?: boolean } & Omit<InlineProps, 'value' | 'onCommit'>) {
  return <Inline inputMode="decimal" value={value == null ? '' : value.toLocaleString('uk-UA', { maximumFractionDigits: 4 })}
    onCommit={s => { const n = parseNum(s); if (n == null && clearable && s.trim() === '' && value != null) onCommit(null); else if (n != null && n !== value) onCommit(n) }}
    className={cn('num text-right', className)} {...rest} />
}

const ISO = /^\d{4}-\d{2}-\d{2}$/
/** ISO date stored ('2026-11-23'), dd.mm.yyyy shown (dd.mm when `short`); the native date picker opens on click. */
export function DateField({ value, onChange, className, disabled, short, placeholder = 'дд.мм.рррр' }: { value?: string | null; onChange: (v: string | null) => void; className?: string; disabled?: boolean; short?: boolean; placeholder?: string }) {
  const ref = useRef<HTMLInputElement>(null)
  const ok = !!value && ISO.test(value)
  return (
    <span className={cn('relative inline-flex', className?.includes('w-') ? '' : 'w-full')}>
      <button type="button" disabled={disabled} aria-label={placeholder} onClick={() => { try { ref.current?.showPicker() } catch { ref.current?.focus() } }}
        className={cn(INLINE, 'num text-left', !ok && 'text-faint', className)}>
        {ok ? `${value.slice(8, 10)}.${value.slice(5, 7)}${short ? '' : `.${value.slice(0, 4)}`}` : placeholder}
      </button>
      <input ref={ref} type="date" tabIndex={-1} aria-hidden value={ok ? value : ''} disabled={disabled} onChange={e => onChange(ISO.test(e.target.value) ? e.target.value : null)}
        className="pointer-events-none absolute bottom-0 left-0 h-0 w-full opacity-0 [color-scheme:dark]" />
    </span>
  )
}
