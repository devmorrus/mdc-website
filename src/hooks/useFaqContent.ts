import { useEffect, useMemo, useState } from 'react'

import type { PublicFaqItem } from '../types/faq'
import { createFaqContentService } from '../services/faq/faqContentService'

interface UseFaqContentResult {
  data: PublicFaqItem[]
  isLoading: boolean
  error: string | null
}

export function useFaqContent(): UseFaqContentResult {
  const isApiMode = import.meta.env.VITE_FAQ_CONTENT_MODE === 'api'
  const service = useMemo(() => createFaqContentService(), [])
  const [data, setData] = useState<PublicFaqItem[]>([])
  const [isLoading, setIsLoading] = useState(isApiMode)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isApiMode) {
      return
    }

    let isMounted = true

    async function loadFaqItems() {
      try {
        const items = await service.getFaqItems()

        if (isMounted) {
          setData(items)
          setError(null)
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Failed to load FAQ content.')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadFaqItems()

    return () => {
      isMounted = false
    }
  }, [isApiMode, service])

  return { data, isLoading, error }
}
