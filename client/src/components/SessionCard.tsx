import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Video, Calendar, Clock } from 'lucide-react';
import { Session, User } from '@shared/schema';

interface SessionCardProps {
  session: Session;
  partner: User;
  isTeaching: boolean;
  onJoin?: () => void;
  onPrepare?: () => void;
}

export function SessionCard({ session, partner, isTeaching, onJoin, onPrepare }: SessionCardProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'active': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow" data-testid={`card-session-${session.id}`}>
      <CardContent className="p-4">
        <div className="flex items-center space-x-4 mb-4">
          <Avatar className="w-12 h-12">
            <AvatarImage src={partner.profilePicture || undefined} alt={partner.displayName} />
            <AvatarFallback>{partner.displayName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h4 className="font-semibold text-foreground" data-testid="text-session-title">
              {session.title}
            </h4>
            <p className="text-sm text-muted-foreground">
              {isTeaching ? 'Teaching to' : 'Learning from'} {partner.displayName}
            </p>
            <div className="flex items-center space-x-2 mt-1">
              <Badge variant="secondary" className="text-xs">
                {session.skill}
              </Badge>
              <Badge className={`text-xs ${getStatusColor(session.status)}`}>
                {session.status}
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(session.scheduledAt)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{formatTime(session.scheduledAt)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Video className="w-4 h-4" />
            <span>{session.duration} min</span>
          </div>
        </div>

        {session.description && (
          <p className="text-sm text-muted-foreground mb-4">{session.description}</p>
        )}

        <div className="flex space-x-2">
          {session.status === 'pending' && (
            <>
              {isTeaching ? (
                <Button 
                  variant="secondary" 
                  size="sm" 
                  onClick={onPrepare}
                  data-testid="button-prepare-session"
                >
                  Prepare
                </Button>
              ) : (
                <Button 
                  size="sm" 
                  onClick={onJoin}
                  data-testid="button-join-session"
                >
                  Join
                </Button>
              )}
            </>
          )}
          {session.status === 'active' && (
            <Button 
              size="sm" 
              onClick={onJoin}
              data-testid="button-join-active-session"
            >
              <Video className="w-4 h-4 mr-1" />
              Join Now
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
