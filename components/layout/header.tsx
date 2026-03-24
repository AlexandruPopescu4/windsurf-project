"use client"

import { Bell, Search, User, Settings, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

interface HeaderProps {
  userName?: string
  userAvatar?: string
  notificationCount?: number
}

export function Header({ 
  userName = "Dr. Emily Roberts", 
  userAvatar = "/avatars/emily.jpg",
  notificationCount = 3 
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-8">
        {/* Search */}
        <div className="flex flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search patients, exercises, or anything..."
              className="pl-12 h-12 bg-muted/50 border-border/30 focus:bg-background rounded-xl hover:border-border/80 transition-all duration-200"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-4">
          {/* Help */}
          <Button variant="ghost" size="sm" className="h-10 w-10 rounded-xl">
            <HelpCircle className="h-4 w-4" />
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative h-10 w-10 rounded-xl">
            <Bell className="h-4 w-4" />
            {notificationCount > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center p-0">
                {notificationCount}
              </Badge>
            )}
          </Button>

          {/* User Profile */}
          <div className="flex items-center space-x-3 pl-4 border-l border-border/50">
            <div className="hidden lg:block text-right">
              <p className="text-sm font-semibold">{userName}</p>
              <p className="text-xs text-muted-foreground">Physical Therapist</p>
            </div>
            <div className="relative">
              <Avatar className="h-10 w-10 rounded-xl border-2 border-border/50">
                <AvatarImage src={userAvatar} alt={userName} />
                <AvatarFallback className="rounded-xl">
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-emerald-500 border-2 border-background"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
