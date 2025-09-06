import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Trophy, Flame } from 'lucide-react';
import { User } from '@shared/schema';
import { useUser } from '@/context/UserContext';

interface LeaderboardTableProps {
  users: User[];
}

export function LeaderboardTable({ users }: LeaderboardTableProps) {
  const { user: currentUser } = useUser();

  const getRankIcon = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return null;
  };

  const isCurrentUser = (user: User) => currentUser?.id === user.id;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Trophy className="w-5 h-5" />
          <span>Top Skill Sharers</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Rank
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  XP
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Sessions
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Streak
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((user, index) => {
                const rank = index + 1;
                const rankIcon = getRankIcon(rank);
                const isCurrent = isCurrentUser(user);
                
                return (
                  <tr 
                    key={user.id} 
                    className={`hover:bg-muted/50 ${isCurrent ? 'bg-primary/10 border-l-4 border-primary' : ''}`}
                    data-testid={`row-leaderboard-${rank}`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        {rankIcon && (
                          <span className="text-2xl mr-2">{rankIcon}</span>
                        )}
                        <span className={`font-semibold ${isCurrent ? 'text-primary' : 'text-foreground'}`}>
                          {rank}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={user.profilePicture || undefined} alt={user.displayName} />
                          <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-foreground">
                            {user.displayName}
                            {isCurrent && <span className="text-muted-foreground ml-1">(You)</span>}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {user.skillsOffered[0] || 'Skill Sharer'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-secondary" data-testid={`text-xp-${rank}`}>
                        {user.xp.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-foreground" data-testid={`text-sessions-${rank}`}>
                        {user.totalSessions}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-1">
                        <Flame className="w-4 h-4 text-accent" />
                        <span className="font-semibold text-accent" data-testid={`text-streak-${rank}`}>
                          {user.streak}
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
