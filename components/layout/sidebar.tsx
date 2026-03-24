"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  Home, 
  Users, 
  Calendar, 
  Activity, 
  Settings, 
  FileText,
  BarChart3,
  Dumbbell,
  Sparkles
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/therapist/dashboard', icon: Home },
  { name: 'Patients', href: '/therapist/patients', icon: Users },
  { name: 'Appointments', href: '/therapist/appointments', icon: Calendar },
  { name: 'Exercise Programs', href: '/therapist/exercises', icon: Dumbbell },
  { name: 'Progress', href: '/therapist/progress', icon: BarChart3 },
  { name: 'Reports', href: '/therapist/reports', icon: FileText },
  { name: 'Settings', href: '/therapist/settings', icon: Settings },
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div className={cn("w-80 border-r border-border/50 bg-white/80 backdrop-blur-sm", className)}>
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-20 items-center border-b border-border/50 px-8">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight">KineTrack</span>
              <p className="text-xs text-muted-foreground">Physical Therapy Platform</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 p-4">
          <div className="mb-6">
            <h3 className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Main
            </h3>
          </div>
          <div className="flex flex-col space-y-2 px-3 py-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200 hover:bg-accent/50 hover:text-accent-foreground group",
                  pathname === item.href
                    ? "bg-accent text-accent-foreground shadow-sm border-l-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5 transition-transform group-hover:scale-110" />
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
          </div>
        </nav>

        {/* Bottom Section */}
        <div className="border-t border-border/50 p-4">
          <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-cyan-50 p-4 border border-emerald-200/50">
            <div className="flex items-center space-x-3 mb-3">
              <div className="h-8 w-8 rounded-xl bg-emerald-500 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-emerald-800">Pro Tip</h4>
                <p className="text-xs text-emerald-600">Track daily adherence for better outcomes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
