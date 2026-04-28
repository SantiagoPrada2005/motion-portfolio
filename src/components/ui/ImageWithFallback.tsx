import { useState, type ImgHTMLAttributes } from 'react'

interface ImageWithFallbackProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallback?: string
}

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  fallback = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600" fill="%23E8E4DF"%3E%3Crect width="800" height="600" /%3E%3C/svg%3E',
  ...props
}: ImageWithFallbackProps) {
  const [loaded, setLoaded] = useState(false)
  const [errored, setErrored] = useState(false)

  return (
    <div className="relative overflow-hidden">
      {!loaded && !errored && (
        <div className="absolute inset-0 bg-warm-stone/30 dark:bg-espresso/20 animate-pulse rounded-[inherit]" />
      )}
      <img
        src={errored ? fallback : src}
        alt={alt}
        className={`transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        {...props}
      />
    </div>
  )
}
