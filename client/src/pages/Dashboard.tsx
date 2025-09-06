import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Video, 
  GraduationCap, 
  Presentation, 
  Trophy, 
  TrendingUp,
  Calendar,
  Clock,
  Search,
  Plus,
  Award
} from 'lucide-react';
import { useUser } from '@/context/UserContext';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
import { dummyUsers, dummySessions } from '@/data/dummy';
import { useToast } from '@/hooks/use-toast';

export default function Dashboard() {
  const { user } = useUser();
  const { toast } = useToast();

  // Mock data for dashboard - in real app would fetch from API
  const upcomingSessions = dummySessions.slice(0, 3);
  const recentAchievements = [
    { id: '1', title: '7-Day Streak!', description: 'Keep the momentum going', icon: '🔥' },
    { id: '2', title: '5-Star Teacher', description: 'Earned from recent Python session', icon: '⭐' },
    { id: '3', title: 'Level Up!', description: 'Welcome to Level 12', icon: '🚀' },
  ];

  const handleQuickAction = (action: string) => {
    toast({
      title: `${action} Action`,
      description: `${action} feature activated! Here's your interactive response.`,
      duration: 3000,
    });
  };

  const handleJoinSession = (sessionTitle: string) => {
    toast({
      title: "Session Starting!",
      description: `Preparing to join "${sessionTitle}". Check your notifications for meeting details.`,
      duration: 4000,
    });
  };

  const handleViewAchievement = (achievement: string) => {
    toast({
      title: "Achievement Unlocked! 🎉",
      description: `${achievement} - You're doing amazing! Keep up the great work.`,
      duration: 4000,
    });
  };

  if (!user) return null;

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2" data-testid="text-welcome">
          Welcome back, {user.displayName}! 👋
        </h2>
        <p className="text-muted-foreground">
          Ready to share your skills and learn something new today?
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Sessions</p>
                <p className="text-2xl font-bold text-foreground" data-testid="text-total-sessions">
                  {user.totalSessions}
                </p>
              </div>
              <div className="bg-primary text-primary-foreground rounded-lg p-3">
                <Video className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-secondary mr-1" />
              <span className="text-secondary">+12%</span>
              <span className="text-muted-foreground ml-1">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Skills Taught</p>
                <p className="text-2xl font-bold text-foreground" data-testid="text-skills-taught">
                  {user.skillsTaught}
                </p>
              </div>
              <div className="bg-secondary text-white rounded-lg p-3">
                <Presentation className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-secondary mr-1" />
              <span className="text-secondary">+2</span>
              <span className="text-muted-foreground ml-1">this week</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Skills Learned</p>
                <p className="text-2xl font-bold text-foreground" data-testid="text-skills-learned">
                  {user.skillsLearned}
                </p>
              </div>
              <div className="bg-accent text-accent-foreground rounded-lg p-3">
                <GraduationCap className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-secondary mr-1" />
              <span className="text-secondary">+3</span>
              <span className="text-muted-foreground ml-1">this month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Community Rank</p>
                <p className="text-2xl font-bold text-foreground" data-testid="text-rank">
                  #{Math.floor(user.xp / 100) + 10}
                </p>
              </div>
              <div className="bg-purple-600 text-white rounded-lg p-3">
                <Trophy className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-secondary mr-1" />
              <span className="text-secondary">↑ 5</span>
              <span className="text-muted-foreground ml-1">positions</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Upcoming Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Upcoming Sessions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Video className="w-5 h-5" />
              <span>Upcoming Sessions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingSessions.map((session, index) => {
                const partner = dummyUsers.find(u => 
                  u.id === (session.teacherId === user.id ? session.learnerId : session.teacherId)
                );
                const isTeaching = session.teacherId === user.id;
                
                return (
                  <div 
                    key={session.id} 
                    className="flex items-center space-x-4 p-4 bg-muted rounded-lg"
                    data-testid={`card-upcoming-session-${index}`}
                  >
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={partner?.profilePicture || undefined} alt={partner?.displayName} />
                      <AvatarFallback>
                        {partner?.displayName?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{session.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {isTeaching ? 'Teaching to' : 'Learning from'} {partner?.displayName}
                      </p>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
                        <Calendar className="w-3 h-3" />
                        <span>Today</span>
                        <Clock className="w-3 h-3" />
                        <span>3:00 PM</span>
                      </div>
                    </div>
                    <Button 
                      size="sm" 
                      className={isTeaching ? "bg-secondary hover:bg-secondary/90" : ""}
                      data-testid={`button-session-${index}`}
                      onClick={() => handleJoinSession(session.title)}
                    >
                      {isTeaching ? 'Prepare' : 'Join'}
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="w-5 h-5" />
              <span>Recent Achievements</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAchievements.map((achievement, index) => (
                <div 
                  key={achievement.id}
                  className="flex items-center space-x-4 p-4 bg-gradient-to-r from-accent/10 to-secondary/10 rounded-lg border border-accent/20 cursor-pointer hover:bg-gradient-to-r hover:from-accent/20 hover:to-secondary/20 transition-all duration-200"
                  data-testid={`card-achievement-${index}`}
                  onClick={() => handleViewAchievement(achievement.title)}
                >
                  <div className="text-2xl">{achievement.icon}</div>
                  <div>
                    <p className="font-semibold text-foreground">{achievement.title}</p>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/skill-matcher">
              <Button 
                variant="outline" 
                className="flex flex-col items-center p-6 h-auto space-y-2 hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="button-find-skills"
              >
                <Search className="w-6 h-6" />
                <span className="text-sm font-medium">Find Skills</span>
              </Button>
            </Link>
            
            <Link href="/profile">
              <Button 
                variant="outline" 
                className="flex flex-col items-center p-6 h-auto space-y-2 hover:bg-secondary hover:text-white transition-colors"
                data-testid="button-add-skill"
              >
                <Plus className="w-6 h-6" />
                <span className="text-sm font-medium">Add Skill</span>
              </Button>
            </Link>
            
            <Link href="/sessions">
              <Button 
                variant="outline" 
                className="flex flex-col items-center p-6 h-auto space-y-2 hover:bg-accent hover:text-accent-foreground transition-colors"
                data-testid="button-schedule"
              >
                <Calendar className="w-6 h-6" />
                <span className="text-sm font-medium">Schedule</span>
              </Button>
            </Link>
            
            <Link href="/leaderboard">
              <Button 
                variant="outline" 
                className="flex flex-col items-center p-6 h-auto space-y-2 hover:bg-purple-600 hover:text-white transition-colors"
                data-testid="button-leaderboard"
              >
                <Trophy className="w-6 h-6" />
                <span className="text-sm font-medium">Leaderboard</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
