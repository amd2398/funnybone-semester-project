'use server'

import { fetchLikedCaptionsAction } from '@/app/actions/captions/fetch-liked-captions-action'
import { classifyHumor, type HumorStyle } from '@/lib/classify-humor'
import { HUMOR_STYLES, type HumorOverrides } from '@/lib/humor-overrides'

export type HumorPreference = {
  style: HumorStyle
  count: number
  percentage: number
}

export async function fetchHumorPreferencesAction(
  overrides: HumorOverrides = {}
): Promise<HumorPreference[]> {
  const captions = await fetchLikedCaptionsAction()

  if (captions.length === 0) {
    return []
  }

  const counts = new Map<HumorStyle, number>()

  for (const caption of captions) {
    const correctedStyle = overrides?.[caption.id]

    const style = HUMOR_STYLES.includes(correctedStyle)
      ? correctedStyle
      : classifyHumor(caption.content ?? '')

    counts.set(style, (counts.get(style) ?? 0) + 1)
  }

  return Array.from(counts.entries())
    .map(([style, count]) => ({
      style,
      count,
      percentage: Math.round((count / captions.length) * 100),
    }))
    .sort((a, b) => b.count - a.count)
}
