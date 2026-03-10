import React from 'react'
import { useCallback, useMemo } from 'react'

// Optimize components with React.memo
export const withMemo = <P extends object>(
  Component: React.ComponentType<P>,
  displayName?: string
): React.ComponentType<P> => {
  const Memoized = React.memo(Component)
  Memoized.displayName = displayName || Component.displayName || 'MemoizedComponent'
  return Memoized
}

// Debounce hook for performance
export const useDebounce = <T,>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = React.useState(value)

  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(handler)
  }, [value, delay])

  return debouncedValue
}

// useCallback wrapper for better performance
export const useCallbackMemo = <T extends (...args: any[]) => any>(
  callback: T,
  deps: React.DependencyList
): T => {
  return useCallback(callback, deps) as T
}

// useMemo wrapper
export const useMemoValue = <T,>(factory: () => T, deps: React.DependencyList): T => {
  return useMemo(factory, deps)
}

// Image lazy loading component
export interface LazyImageProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string
  alt: string
  placeholder?: string
  width?: number
  height?: number
}

export const LazyImage = React.forwardRef<HTMLImageElement, LazyImageProps>(
  ({ src, alt, placeholder, width, height, ...props }, ref) => {
    const [imgSrc, setImgSrc] = React.useState(placeholder || src)
    const [isLoading, setIsLoading] = React.useState(true)

    const handleLoad = useCallback(() => {
      setImgSrc(src)
      setIsLoading(false)
    }, [src])

    return (
      <img
        ref={ref}
        src={imgSrc}
        alt={alt}
        onLoad={handleLoad}
        width={width}
        height={height}
        className={`${isLoading ? 'shimmer' : ''} ${props.className || ''}`}
        {...props}
      />
    )
  }
)

LazyImage.displayName = 'LazyImage'

// Performance monitoring hook
export const usePerformanceMetrics = (componentName: string) => {
  React.useEffect(() => {
    const startTime = performance.now()

    return () => {
      const endTime = performance.now()
      if (endTime - startTime > 100) {
        console.warn(
          `⚠️ ${componentName} render time: ${(endTime - startTime).toFixed(2)}ms`
        )
      }
    }
  }, [componentName])
}

// Intersection Observer for scroll optimization
export const useIntersectionObserver = (ref: React.RefObject<HTMLElement>) => {
  const [isVisible, setIsVisible] = React.useState(false)

  React.useEffect(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [ref])

  return isVisible
}
