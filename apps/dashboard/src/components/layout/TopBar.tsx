import type { User } from '@supabase/supabase-js'
import { LogOut } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'

export function TopBar({ user }: { user: User }) {
  const { signOut } = useAuth()

  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-border bg-card flex-shrink-0">
      <div />
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">{user.email}</span>
        <button
          onClick={signOut}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </header>
  )
}
