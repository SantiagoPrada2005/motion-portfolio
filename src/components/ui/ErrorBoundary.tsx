import { Component, type ReactNode, type ErrorInfo } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary] Uncaught error:', error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="min-h-screen flex items-center justify-center bg-warm-cream dark:bg-oled-black px-6">
            <div className="text-center max-w-md">
              <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-warm-gold bg-warm-gold/10 mb-4">
                Error
              </span>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-espresso dark:text-warm-cream mb-4">
                Something went wrong
              </h1>
              <p className="font-sans text-espresso/60 dark:text-warm-cream/50 text-sm mb-8">
                {this.state.error?.message || 'An unexpected error occurred.'}
              </p>
              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-3 rounded-full px-6 py-3 font-sans font-medium text-sm bg-espresso text-white dark:bg-warm-cream dark:text-espresso transition-colors duration-300"
              >
                Reload Page
              </button>
            </div>
          </div>
        )
      )
    }

    return this.props.children
  }
}
