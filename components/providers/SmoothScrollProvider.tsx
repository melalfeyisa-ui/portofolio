"use client"

import { createContext, useEffect, useState } from "react"

export const SmoothScrollContext = createContext({
  scroll: null as LocomotiveScroll | null,
})

interface SmoothScrollProviderProps {
  children: React.ReactNode
  options?: any
}

export const SmoothScrollProvider = ({
  children,
  options,
}: SmoothScrollProviderProps) => {
  const [scroll, setScroll] = useState<LocomotiveScroll | null>(null)

  useEffect(() => {
    let scrollInstance: LocomotiveScroll | null = null
    let isMounted = true

    ;(async () => {
      try {
        const LocomotiveScroll = (await import("locomotive-scroll")).default

        if (isMounted) {
          scrollInstance = new LocomotiveScroll({
            el: document.querySelector("[data-scroll-container]"),
            ...options,
          })

          setScroll(scrollInstance)
        }
      } catch (error) {
        console.error(`[SmoothScrollProvider]: ${error}`)
      }
    })()

    return () => {
      isMounted = false
      try {
        if (scrollInstance && scrollInstance.destroy && typeof scrollInstance.destroy === 'function') {
          scrollInstance.destroy()
        }
      } catch (error) {
        console.error('Error destroying scroll instance:', error)
      }
      scrollInstance = null
    }
  }, [options])

  return (
    <SmoothScrollContext.Provider
      value={{
        scroll,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  )
}
