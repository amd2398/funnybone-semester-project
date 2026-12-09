
'use client'

import { useEffect, useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { ThumbsUp } from 'lucide-react'
import { BrandImage } from '@/components/brand-image'
import { CaptionModal } from '@/components/ui/caption-modal'
import { checkAuthStatusAction } from '@/app/actions/auth/check-auth-status'
import { fetchLikedCaptionsAction } from '@/app/actions/captions/fetch-liked-captions-action'
import { classifyHumor, type HumorStyle } from '@/lib/classify-humor'

const HUMOR_STYLES: HumorStyle[] = [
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

type LikedCaption = {
  id: string
  content: string
  image_id: string
  image_url: string
}

export default function MyLikesPage() {
  const [captions, setCaptions] = useState<LikedCaption[]>([])
  const [humorOverrides, setHumorOverrides] = useState<
    Record<string, HumorStyle>
  >({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [visibleCount, setVisibleCount] = useState(8)
  const router = useRouter()

  useEffect(() => {
    let active = true

    async function loadLikes() {
      try {
        const auth = await checkAuthStatusAction()

        if (!auth.isAuthenticated || auth.isAnonymous) {
          router.push('/login')
          return
        }

        const results = await fetchLikedCaptionsAction()

        if (active) {
          setCaptions(results)
        }
      } catch (err) {
        console.error('Failed to load likes:', err)
        if (active) {
          setError('Could not load your liked captions.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadLikes()

    return () => {
      active = false
    }
  }, [router])

  // Recalculate humor preferences whenever a label changes.
  const preferences = useMemo(() => {
    if (captions.length === 0) return []

    const counts = new Map<HumorStyle, number>()

    for (const caption of captions) {
      const style =
        humorOverrides[caption.id] ??
        classifyHumor(caption.content ?? '')

      counts.set(style, (counts.get(style) ?? 0) + 1)
    }

    return Array.from(counts.entries())
      .map(([style, count]) => ({
        style,
        count,
        percentage: Math.round(
          (count / captions.length) * 100
        ),
      }))
      .sort((a, b) => b.count - a.count)
  }, [captions, humorOverrides])

  // Update an individual caption's humor category.
  function handleHumorChange(
    captionId: string,
    style: HumorStyle
  ) {
    setHumorOverrides((previous) => ({
      ...previous,
      [captionId]: style,
    }))
  }

  const visibleCaptions = captions.slice(0, visibleCount)

  return (
    <div className="flex-1 w-full flex flex-col gap-8 p-4">
      <div className="w-full max-w-7xl mx-auto px-4 space-y-3">
        <h1 className="text-base sm:text-2xl font-normal flex items-center gap-2 text-primary">
          <ThumbsUp className="w-6 h-6" />
          My Likes
          <span className="text-primary/75 text-base sm:text-lg">
            ({captions.length})
          </span>
        </h1>

        <p className="text-sm text-muted-foreground">
          Explore your liked captions and humor styles.
          Your likes help personalize your For You feed.
        </p>

        {!loading && !error && (
          <div className="rounded-lg border border-primary/20 bg-background/30 p-4 max-w-xs">
            <p className="text-sm text-muted-foreground">
              Total captions upvoted
            </p>
            <p className="text-3xl font-bold text-primary mt-1">
              {captions.length}
            </p>
          </div>
        )}
      </div>

      {/* Humor Preference Analysis */}
      {!loading && !error && preferences.length > 0 && (
        <div className="w-full max-w-7xl mx-auto px-4">
          <div className="rounded-lg border border-primary/20 bg-background/30 p-5 space-y-5">
            <div>
              <h2 className="text-xl font-semibold text-primary">
                Your Top Humor Preferences
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Discover which humor styles you enjoy most
                based on your upvoted captions.
              </p>
            </div>

            <div className="space-y-4">
              {preferences.map((preference, index) => (
                <div
                  key={preference.style}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">
                        #{index + 1}
                      </span>
                      <span className="text-sm font-medium capitalize">
                        {preference.style}
                      </span>
                    </div>

                    <span className="text-sm text-muted-foreground">
                      {preference.count}{' '}
                      {preference.count === 1 ? 'like' : 'likes'}{' '}
                      ({preference.percentage}%)
                    </span>
                  </div>

                  <div className="w-full bg-primary/10 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-primary h-3 rounded-full transition-all duration-500"
                      style={{
                        width: `${preference.percentage}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-muted-foreground">
              Preferences update automatically when you
              change a caption's humor category.
            </p>
          </div>
        </div>
      )}

      {/* Instructions for editing humor categories */}
      {!loading && !error && captions.length > 0 && (
        <div className="w-full max-w-7xl mx-auto px-4">
          <h2 className="text-lg font-semibold text-primary">
            Your Liked Captions
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Disagree with a humor label? Select a different
            category to adjust your humor preference breakdown.
            Changes apply to this view until you leave or refresh.
          </p>
        </div>
      )}

      {loading ? (
        <p className="text-center text-muted-foreground">
          Loading your likes...
        </p>
      ) : error ? (
        <p className="text-center text-destructive">
          {error}
        </p>
      ) : captions.length === 0 ? (
        <div className="text-center space-y-4 py-12">
          <ThumbsUp className="w-16 h-16 text-muted-foreground mx-auto" />
          <p className="text-xl text-muted-foreground">
            No liked captions yet!
          </p>
          <p className="text-sm text-muted-foreground">
            Start upvoting captions to see them here.
          </p>
        </div>
      ) : (
        <div className="w-full max-w-7xl mx-auto p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {visibleCaptions.map((caption, index) => (
              <div
                key={caption.id}
                onClick={() => setSelectedIndex(index)}
                className="relative cursor-pointer group w-full h-full flex"
              >
                <div className="relative bg-[#1a1a1a] rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col w-full sm:max-w-[350px] sm:mx-auto h-full">
                  <div className="p-3 flex items-center gap-2">
                    <BrandImage
                      variant="mark"
                      alt="Crackd"
                      className="w-6 h-6"
                    />
                    <span className="text-primary text-sm font-bold">
                      Crackd
                    </span>
                  </div>

                  <div className="px-3 pb-3">
                    <p className="text-white text-base leading-relaxed font-medium line-clamp-3">
                      {caption.content}
                    </p>
                  </div>

                  <div className="w-full flex-1 min-h-[320px] px-3 pb-3">
                    <img
                      src={caption.image_url}
                      alt="Caption image"
                      className="w-full h-[320px] object-contain rounded"
                      loading="lazy"
                    />
                  </div>

                  {/* Editable humor category and liked indicator */}
                  <div className="p-3 bg-[#1a1a1a] border-t border-white/10 flex items-center justify-between gap-2">
                    <select
                      aria-label="Change humor category"
                      value={
                        humorOverrides[caption.id] ??
                        classifyHumor(caption.content ?? '')
                      }
                      onClick={(event) => event.stopPropagation()}
                      onChange={(event) =>
                        handleHumorChange(
                          caption.id,
                          event.target.value as HumorStyle
                        )
                      }
                      className="min-w-0 max-w-full flex-1 bg-[#252525] text-gray-200 text-xs capitalize border border-white/20 rounded-md px-2 py-2 cursor-pointer hover:border-primary focus:outline-none focus:border-primary transition-colors"
                    >
                      {HUMOR_STYLES.map((style) => (
                        <option
                          key={style}
                          value={style}
                          className="capitalize"
                        >
                          {style
                            .split('-')
                            .map(
                              (word) =>
                                word.charAt(0).toUpperCase() +
                                word.slice(1)
                            )
                            .join('-')}{' '}
                          Humor
                        </option>
                      ))}
                    </select>

                    <div className="flex items-center gap-2 text-primary shrink-0">
                      <ThumbsUp className="w-4 h-4 fill-current" />
                      <span className="text-xs">Liked</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {visibleCount < captions.length && (
            <div className="flex justify-center mt-8">
              <button
                onClick={() =>
                  setVisibleCount((count) => count + 8)
                }
                className="px-6 py-2 bg-primary/20 hover:bg-primary/30 text-primary rounded-full transition-colors"
              >
                Load More
              </button>
            </div>
          )}
        </div>
      )}

      {selectedIndex !== null && (
        <CaptionModal
          items={captions.map((caption) => ({
            id: caption.id,
            content: caption.content,
            imageUrl: caption.image_url,
          }))}
          currentIndex={selectedIndex}
          onClose={() => setSelectedIndex(null)}
          onIndexChange={setSelectedIndex}
          savedCaptionIds={[]}
          onSave={() => {}}
          wrapNavigation
        />
      )}
    </div>
  )
}
