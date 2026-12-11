import { Suspense, lazy, useEffect, useState, useRef } from "react"
import type { Application } from "@splinetool/runtime"

// Loaded on demand so the Spline runtime (~2 MB) is not part of the main bundle
// and is never downloaded when the scene is skipped (for example, reduced motion).
const Spline = lazy(() => import("@splinetool/react-spline"))

interface SplineSceneProps {
  scene: string
  className?: string
}

/** Static stand-in shown while the scene loads, and used on its own when motion is reduced. */
export function SceneFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center" aria-hidden="true">
      <div
        className="relative rounded-full"
        style={{
          width: "min(220px, 70%)",
          aspectRatio: "1 / 1",
          background: "radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.05) 45%, rgba(0, 0, 0, 0.1))",
          boxShadow: "0 20px 60px rgba(255, 255, 255, 0.1), inset 0 0 40px rgba(255, 255, 255, 0.08)",
        }}
      />
    </div>
  )
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  const [sceneUrl, setSceneUrl] = useState<string | null>(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const splineRef = useRef<Application | null>(null)

  // Intersection Observer: load Spline when near viewport, pause when scrolled away
  useEffect(() => {
    if (!containerRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !shouldLoad) {
            setShouldLoad(true)
          }
          setIsVisible(entry.isIntersecting)
        })
      },
      { rootMargin: "200px", threshold: 0 }
    )

    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [shouldLoad])

  // Pause rendering when the tab is hidden
  useEffect(() => {
    const handleVisibilityChange = () => setIsVisible(!document.hidden)
    document.addEventListener("visibilitychange", handleVisibilityChange)
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange)
  }, [])

  // The runtime exposes play()/stop(); the previous pause() call did not exist.
  useEffect(() => {
    const spline = splineRef.current
    if (!spline) return
    if (isVisible) spline.play()
    else spline.stop()
  }, [isVisible])

  // Fetch scene as blob for better caching and performance
  useEffect(() => {
    if (!shouldLoad) return

    let cancelled = false
    let objectUrl: string | null = null

    async function warmScene() {
      try {
        const resp = await fetch(scene, { mode: "cors", cache: "force-cache" })
        if (!resp.ok) throw new Error(`Failed to fetch scene: ${resp.status}`)
        const blob = await resp.blob()
        objectUrl = URL.createObjectURL(blob)
        if (!cancelled) setSceneUrl(objectUrl)
      } catch (err) {
        console.warn("Spline scene preload failed, using remote URL", err)
        if (!cancelled) setSceneUrl(scene)
      }
    }

    warmScene()

    return () => {
      cancelled = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [scene, shouldLoad])

  return (
    <div ref={containerRef} className={`w-full h-full ${className || ""}`} aria-hidden="true">
      {!shouldLoad || !sceneUrl ? (
        <SceneFallback />
      ) : (
        <Suspense fallback={<SceneFallback />}>
          <Spline
            scene={sceneUrl}
            className={className}
            onLoad={(spline) => {
              splineRef.current = spline
              if (!isVisible) spline.stop()
            }}
          />
        </Suspense>
      )}
    </div>
  )
}
