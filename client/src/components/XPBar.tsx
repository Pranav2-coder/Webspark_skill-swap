import React from 'react';
import { Progress } from '@/components/ui/progress';
import { useUser } from '@/context/UserContext';

export function XPBar() {
  const { user } = useUser();
  
  if (!user) return null;

  const currentLevelXP = user.xp % 100;
  const nextLevelXP = 100;
  const progress = (currentLevelXP / nextLevelXP) * 100;

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-foreground">Level {user.level}</span>
        <span className="text-xs text-muted-foreground">
          {currentLevelXP}/{nextLevelXP} XP
        </span>
      </div>
      <Progress 
        value={progress} 
        className="h-2"
        data-testid="progress-xp-bar"
      />
      <p className="text-xs text-muted-foreground mt-1">
        {nextLevelXP - currentLevelXP} XP to next level
      </p>
    </div>
  );
}
