import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Trophy, Flame, Target } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { LeaderboardTable } from '@/components/LeaderboardTable';
import { dummyUsers } from '@/data/dummy';
import { useUser } from '@/context/UserContext';

export default function Leaderboard() {
  const { user } = useUser();

  // Sort users by XP for leaderboard
  const leaderboardUsers = [...dummyUsers].sort((a, b) => b.xp - a.xp);

  // Weekly challenge data
  const weeklyChallenge = {
    title: "Teaching Master",
    description: "Complete 5 sessions this week to earn the 'Teaching Master' badge!",
    progress: 3,
    target: 5,
    timeLeft: "3 days left",
    icon: "🏆"
  };

  const challengeProgress = (weeklyChallenge.progress / weeklyChallenge.target) * 100;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2" data-testid="text-page-title">
          Community Leaderboard
        </h2>
        <p className="text-muted-foreground">
          See how you rank among skill sharers this week
        </p>
      </div>

      {/* Weekly Challenge Banner */}
      <Card className="bg-gradient-to-r from-primary to-purple-600 text-white border-0">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <Trophy className="w-6 h-6" />
                <h3 className="text-xl font-bold">Weekly Challenge</h3>
              </div>
              <p className="mb-4 opacity-90">{weeklyChallenge.description}</p>
              
              <div className="bg-white/20 rounded-full h-3 mb-2">
                <div 
                  className="bg-white rounded-full h-3 transition-all duration-300" 
                  style={{ width: `${challengeProgress}%` }}
                  data-testid="progress-weekly-challenge"
                />
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span data-testid="text-challenge-progress">
                  {weeklyChallenge.progress}/{weeklyChallenge.target} sessions completed
                </span>
                <span className="opacity-75">{weeklyChallenge.timeLeft}</span>
              </div>
            </div>
            
            <div className="text-6xl opacity-50 ml-6">
              {weeklyChallenge.icon}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-1" data-testid="text-total-users">
              {leaderboardUsers.length}
            </h3>
            <p className="text-sm text-muted-foreground">Active Users This Week</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-1" data-testid="text-total-sessions">
              {leaderboardUsers.reduce((sum, user) => sum + user.totalSessions, 0)}
            </h3>
            <p className="text-sm text-muted-foreground">Total Sessions Completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Flame className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-1" data-testid="text-highest-streak">
              {Math.max(...leaderboardUsers.map(u => u.streak))}
            </h3>
            <p className="text-sm text-muted-foreground">Highest Streak</p>
          </CardContent>
        </Card>
      </div>

      {/* Current User Stats */}
      {user && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-primary">
              <Trophy className="w-5 h-5" />
              <span>Your Stats</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground mb-1" data-testid="text-user-rank">
                  #{leaderboardUsers.findIndex(u => u.id === user.id) + 1}
                </div>
                <div className="text-sm text-muted-foreground">Current Rank</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary mb-1" data-testid="text-user-xp">
                  {user.xp}
                </div>
                <div className="text-sm text-muted-foreground">Total XP</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent mb-1" data-testid="text-user-sessions">
                  {user.totalSessions}
                </div>
                <div className="text-sm text-muted-foreground">Sessions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1" data-testid="text-user-streak">
                  {user.streak}
                </div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Leaderboard Table */}
      <LeaderboardTable users={leaderboardUsers} />

      {/* Achievement Spotlight */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Trophy className="w-5 h-5" />
            <span>Recent Achievements</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-accent/10 to-secondary/10 rounded-lg border border-accent/20">
              <div className="text-2xl">🥇</div>
              <div>
                <p className="font-semibold text-foreground">Sarah Johnson reached #1!</p>
                <p className="text-sm text-muted-foreground">Climbed to the top of the leaderboard</p>
              </div>
              <div className="ml-auto text-xs text-muted-foreground">2 hours ago</div>
            </div>
            
            <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-lg border border-secondary/20">
              <div className="text-2xl">🔥</div>
              <div>
                <p className="font-semibold text-foreground">Mike Rodriguez hit 50 sessions!</p>
                <p className="text-sm text-muted-foreground">Earned the Master Teacher badge</p>
              </div>
              <div className="ml-auto text-xs text-muted-foreground">1 day ago</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
