
import type { HumorStyle } from '@/lib/classify-humor'

export type HumorOverrides = Record<string, HumorStyle>

export const HUMOR_STYLES: HumorStyle[] = [
  'sarcastic',
  'relatable',
  'absurd',
  'wordplay',
  'dark',
  'wholesome',
  'self-deprecating',
  'satirical',
  'general',
]

export function readHumorOverrides(
  userId: string
): HumorOverrides {
  try {
    const stored = localStorage.getItem(
      `crackd-humor-overrides-${userId}`
    )

    if (!stored) return {}

    const parsed = JSON.parse(stored)

    if (!parsed || typeof parsed !== 'object') return {}

    return Object.fromEntries(
      Object.entries(parsed).filter(([, style]) =>
        HUMOR_STYLES.includes(style as HumorStyle)
      )
    ) as HumorOverrides
  } catch {
    return {}
  }
}

export function saveHumorOverrides(
  userId: string,
  overrides: HumorOverrides
) {
  localStorage.setItem(
    `crackd-humor-overrides-${userId}`,
    JSON.stringify(overrides)
  )
}
