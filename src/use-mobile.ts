import { useSyncExternalStore } from 'react'

const Q = '(max-width: 820px)'
const subscribe = (cb: () => void) => { const m = matchMedia(Q); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb) }

/** Desktop-first: true only on phone-width screens (Telegram Mini App companion). */
export const useIsMobile = () => useSyncExternalStore(subscribe, () => matchMedia(Q).matches)
