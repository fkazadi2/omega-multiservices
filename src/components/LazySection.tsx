'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'

interface LazySectionProps {
  children: ReactNode
  className?: string
  threshold?: number
}

export default function LazySection({ 
  children, 
  className = '', 
  threshold = 0.1 
}: LazySectionProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [hasLoaded, setHasLoaded] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasLoaded) {
          setIsVisible(true)
          setHasLoaded(true)
        }
      },
      { threshold }
    )

    const currentRef = sectionRef.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [threshold, hasLoaded])

  return (
    <div 
      ref={sectionRef} 
      className={`transition-opacity duration-700 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    >
      {hasLoaded ? children : (
        <div className="min-h-96 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-omega-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  )
}
