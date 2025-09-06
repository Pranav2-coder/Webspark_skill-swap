import React from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bell, Menu, ChevronDown } from 'lucide-react';
import { useUser } from '@/context/UserContext';
import { useAuth } from '@/context/AuthContext';
import { useLocation } from 'wouter';

interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const { user } = useUser();
  const { logout } = useAuth();
  const [location] = useLocation();

  const getPageTitle = () => {
    switch (location) {
      case '/dashboard': return 'Dashboard';
      case '/profile': return 'Profile';
      case '/skill-matcher': return 'Skill Matcher';
      case '/sessions': return 'Sessions';
      case '/leaderboard': return 'Leaderboard';
      case '/community': return 'Community';
      case '/store': return 'Store';
      case '/premium': return 'Premium';
      case '/certification': return 'Certification';
      default: return 'SkillSwap';
    }
  };

  return (
    <header className="bg-card border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-muted-foreground hover:text-foreground"
            onClick={onMenuClick}
            data-testid="button-menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-semibold text-foreground" data-testid="text-page-title">
            {getPageTitle()}
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <Button
            variant="ghost"
            size="sm"
            className="relative text-muted-foreground hover:text-foreground"
            data-testid="button-notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center">
              3
            </span>
          </Button>
          
          {/* User Menu */}
          <div className="flex items-center space-x-2">
            <Avatar className="w-8 h-8" data-testid="img-avatar">
              <AvatarImage src={user?.profilePicture || undefined} alt={user?.displayName} />
              <AvatarFallback>
                {user?.displayName?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
              onClick={logout}
              data-testid="button-logout"
            >
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
