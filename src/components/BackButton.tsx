import { useCallback, useEffect, useSyncExternalStore } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeftIcon } from './Icons'
import { trackBackNavigation } from '../analytics'

interface BackButtonProps {
  to?: string
  label?: string
}

function onTelegramReady(update: () => void) {
  window.addEventListener('telegram-webapp-ready', update)
  return () => window.removeEventListener('telegram-webapp-ready', update)
}

export function BackButton({ to = '/', label }: BackButtonProps = {}) {
  const navigate = useNavigate()
  // False on the server and while hydrating, so both render the same button.
  // The page can hydrate before the Telegram SDK arrives, hence the subscription.
  const isTma = useSyncExternalStore(onTelegramReady, () => Boolean(window.__IS_TMA__), () => false)
  const visibleLabel = label || (to.startsWith('/en') ? 'Back' : 'Назад')

  const goBack = useCallback(() => {
    const historyState = window.history.state as { idx?: number } | null
    let hasSameOriginReferrer = false
    try {
      hasSameOriginReferrer = document.referrer
        ? new URL(document.referrer).origin === window.location.origin
        : false
    } catch {
      hasSameOriginReferrer = false
    }

    const shouldUseHistory = (typeof historyState?.idx === 'number' && historyState.idx > 0) || hasSameOriginReferrer
    const mode = window.__IS_TMA__ ? 'telegram' : shouldUseHistory ? 'history' : 'fallback'
    trackBackNavigation(to, mode)

    if (shouldUseHistory) {
      navigate(-1)
      return
    }

    navigate(to)
  }, [navigate, to])

  useEffect(() => {
    const tg = window.Telegram?.WebApp
    if (!window.__IS_TMA__ || !tg?.BackButton) return

    tg.BackButton.show()
    const handler = () => goBack()
    tg.BackButton.onClick(handler)

    return () => {
      tg.BackButton.offClick(handler)
      tg.BackButton.hide()
    }
  }, [goBack, isTma])

  // In TMA — native back button handles it, hide the HTML one
  if (isTma) return null

  return (
    <button className="back-nav" onClick={goBack}>
      <ChevronLeftIcon size={18} />
      <span>{visibleLabel}</span>
    </button>
  )
}
