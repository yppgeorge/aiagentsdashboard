import { cn } from '../../lib/utils'

export function LoadingSpinner({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin',
        className,
      )}
    />
  )
}

export function PageLoader() {
  return (
    <div className="flex items-center justify-center h-48">
      <LoadingSpinner className="w-7 h-7" />
    </div>
  )
}
