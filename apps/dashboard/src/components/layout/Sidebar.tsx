import { NavLink } from 'react-router-dom'
import { LayoutDashboard, GitFork, MessageSquare, Settings, Bot } from 'lucide-react'
import { cn } from '../../lib/utils'

const links = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/flow', icon: GitFork, label: 'Flow Graph' },
  { to: '/messages', icon: MessageSquare, label: 'Messages' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export function Sidebar() {
  return (
    <aside className="w-56 flex-shrink-0 flex flex-col border-r border-border bg-card">
      <div className="flex items-center gap-2 px-4 h-14 border-b border-border">
        <Bot className="w-5 h-5 text-primary" />
        <span className="font-semibold text-sm text-foreground">Agent Monitor</span>
      </div>
      <nav className="flex-1 py-3 space-y-0.5 px-2">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground',
              )
            }
          >
            <Icon className="w-4 h-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
