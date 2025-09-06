import React from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  LayoutDashboard, 
  User, 
  Search, 
  Video, 
  Trophy, 
  Users, 
  ShoppingCart, 
  Crown, 
  Award, 
  X,
  ArrowLeftRight
} from 'lucide-react';
import { useUser } from '@/context/UserContext';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user } = useUser();
  const [location] = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Profile', href: '/profile', icon: User },
    { name: 'Skill Matcher', href: '/skill-matcher', icon: Search },
    { name: 'Sessions', href: '/sessions', icon: Video },
    { name: 'Leaderboard', href: '/leaderboard', icon: Trophy },
    { name: 'Community', href: '/community', icon: Users },
    { name: 'Store', href: '/store', icon: ShoppingCart },
    { name: 'Premium', href: '/premium', icon: Crown },
    { name: 'Certification', href: '/certification', icon: Award },
  ];

  const xpProgress = user ? (user.xp % 100) : 0;
  const nextLevelXP = 100;

  return (
    <aside className={cn(
      "sidebar-transition fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform",
      isOpen ? "translate-x-0" : "-translate-x-full",
      "lg:translate-x-0 lg:static lg:inset-0"
    )}>
      <div className="flex flex-col h-full">
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center">
              <ArrowLeftRight className="text-primary-foreground text-sm" />
            </div>
            <span className="font-bold text-lg text-foreground" data-testid="text-logo">SkillSwap</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-muted-foreground hover:text-foreground"
            onClick={onClose}
            data-testid="button-close-sidebar"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* User Stats */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center space-x-3 mb-4">
            <Avatar className="w-10 h-10" data-testid="img-user-avatar">
              <AvatarImage src={user?.profilePicture || undefined} alt={user?.displayName} />
              <AvatarFallback>
                {user?.displayName?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-sm" data-testid="text-username">
                {user?.displayName || 'Guest User'}
              </p>
              <p className="text-xs text-muted-foreground" data-testid="text-user-level">
                Level {user?.level || 1} Mentor
              </p>
            </div>
          </div>
          
          {/* XP Progress */}
          <div className="mb-3">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>XP Progress</span>
              <span data-testid="text-xp-progress">
                {user?.xp || 0}/{nextLevelXP}
              </span>
            </div>
            <Progress value={xpProgress} className="h-2" data-testid="progress-xp" />
          </div>

          {/* Credits & Streak */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-muted rounded-lg p-2 text-center">
              <div className="text-secondary font-bold text-lg" data-testid="text-credits">
                {user?.credits || 0}
              </div>
              <div className="text-xs text-muted-foreground">Credits</div>
            </div>
            <div className="bg-muted rounded-lg p-2 text-center">
              <div className="text-accent font-bold text-lg" data-testid="text-streak">
                {user?.streak || 0}
              </div>
              <div className="text-xs text-muted-foreground">Day Streak</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            
            return (
              <Link key={item.name} href={item.href}>
                <a className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors",
                  isActive 
                    ? "bg-primary text-primary-foreground" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )} data-testid={`link-${item.name.toLowerCase().replace(' ', '-')}`}>
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </a>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
