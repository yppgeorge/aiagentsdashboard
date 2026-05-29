import { Component, type ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? (
        <div className="flex flex-col items-center justify-center h-48 gap-3 text-muted-foreground">
          <AlertTriangle className="w-8 h-8 text-destructive" />
          <p className="text-sm">Something went wrong</p>
          {this.state.error && (
            <p className="text-xs font-mono text-destructive/80">{this.state.error.message}</p>
          )}
        </div>
      )
    }
    return this.props.children
  }
}
