import React, { useState } from 'react';
import { useRoute } from 'wouter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { 
  Video, 
  Mic, 
  MicOff, 
  VideoOff, 
  PhoneOff, 
  MessageSquare,
  Star,
  Calendar,
  Clock,
  User,
  BookOpen
} from 'lucide-react';
import { useUser } from '@/context/UserContext';
import { useToast } from '@/hooks/use-toast';
import { dummySessions, dummyUsers } from '@/data/dummy';

export default function Session() {
  const [match, params] = useRoute('/session/:id');
  const { user, addXP, addCredits, useCredits } = useUser();
  const { toast } = useToast();
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(0);
  const [sessionCompleted, setSessionCompleted] = useState(false);

  // Get session data (in real app, would fetch from API)
  const sessionId = params?.id;
  const session = dummySessions.find(s => s.id === sessionId) || dummySessions[0];
  
  const isTeaching = session.teacherId === user?.id;
  const partnerId = isTeaching ? session.learnerId : session.teacherId;
  const partner = dummyUsers.find(u => u.id === partnerId);

  const handleEndSession = () => {
    if (isTeaching) {
      addCredits(session.creditsEarned);
      addXP(session.xpEarned);
    } else {
      useCredits(1);
      addXP(Math.floor(session.xpEarned / 2));
    }
    
    setSessionCompleted(true);
    toast({
      title: "Session Completed!",
      description: `You earned ${isTeaching ? session.xpEarned : Math.floor(session.xpEarned / 2)} XP`,
    });
  };

  const handleSubmitFeedback = () => {
    if (rating === 0) {
      toast({
        title: "Please rate the session",
        description: "Select a star rating before submitting feedback",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Feedback Submitted",
      description: "Thank you for your feedback!",
    });
    
    // In real app, would submit to API
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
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

  if (sessionCompleted) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <Card>
          <CardHeader className="text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-secondary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-2xl">Session Completed! 🎉</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Session Summary */}
            <div className="bg-muted rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">Session Summary</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Skill:</span>
                  <p className="font-medium">{session.skill}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Duration:</span>
                  <p className="font-medium">{session.duration} minutes</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Role:</span>
                  <p className="font-medium">{isTeaching ? 'Teacher' : 'Learner'}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">XP Earned:</span>
                  <p className="font-medium text-secondary">
                    {isTeaching ? session.xpEarned : Math.floor(session.xpEarned / 2)} XP
                  </p>
                </div>
              </div>
            </div>

            {/* Rating */}
            <div>
              <h3 className="font-semibold text-foreground mb-3">Rate this session</h3>
              <div className="flex space-x-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="text-2xl transition-colors"
                    data-testid={`button-rating-${star}`}
                  >
                    <Star 
                      className={`w-8 h-8 ${
                        star <= rating 
                          ? 'fill-yellow-400 text-yellow-400' 
                          : 'text-gray-300'
                      }`} 
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Feedback */}
            <div>
              <h3 className="font-semibold text-foreground mb-3">Leave feedback</h3>
              <Textarea
                placeholder={`How was your session with ${partner?.displayName}?`}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows={4}
                data-testid="textarea-feedback"
              />
            </div>

            <div className="flex space-x-4">
              <Button 
                onClick={handleSubmitFeedback}
                className="flex-1"
                data-testid="button-submit-feedback"
              >
                Submit Feedback
              </Button>
              <Button 
                variant="outline"
                onClick={() => window.history.back()}
                data-testid="button-back-to-dashboard"
              >
                Back to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Session Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground" data-testid="text-session-title">
                {session.title}
              </h2>
              <p className="text-muted-foreground">
                {isTeaching ? 'Teaching' : 'Learning'} with {partner?.displayName}
              </p>
            </div>
            <Badge variant="secondary" className="text-sm">
              {session.skill}
            </Badge>
          </div>

          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(session.scheduledAt)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatTime(session.scheduledAt)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>{session.duration} minutes</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Video Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Video Area */}
        <div className="lg:col-span-3">
          <Card>
            <CardContent className="p-0">
              <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-video">
                {/* Video Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                  <div className="text-center text-white">
                    <Video className="w-20 h-20 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-semibold">Video Session Active</p>
                    <p className="text-sm opacity-75">
                      {isTeaching ? 'Teaching' : 'Learning'} {session.skill}
                    </p>
                  </div>
                </div>

                {/* Partner Video (Small) */}
                <div className="absolute top-4 right-4 w-48 h-36 bg-gray-800 rounded-lg overflow-hidden">
                  <div className="flex items-center justify-center h-full">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={partner?.profilePicture || undefined} alt={partner?.displayName} />
                      <AvatarFallback>{partner?.displayName?.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </div>
                </div>

                {/* Controls */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-4">
                  <Button
                    variant={isAudioOn ? "secondary" : "destructive"}
                    size="sm"
                    onClick={() => setIsAudioOn(!isAudioOn)}
                    className="rounded-full w-12 h-12"
                    data-testid="button-toggle-audio"
                  >
                    {isAudioOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                  </Button>
                  
                  <Button
                    variant={isVideoOn ? "secondary" : "destructive"}
                    size="sm"
                    onClick={() => setIsVideoOn(!isVideoOn)}
                    className="rounded-full w-12 h-12"
                    data-testid="button-toggle-video"
                  >
                    {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                  </Button>
                  
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleEndSession}
                    className="rounded-full w-12 h-12"
                    data-testid="button-end-session"
                  >
                    <PhoneOff className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Partner Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                {isTeaching ? 'Student' : 'Teacher'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-3 mb-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={partner?.profilePicture || undefined} alt={partner?.displayName} />
                  <AvatarFallback>{partner?.displayName?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">{partner?.displayName}</p>
                  <p className="text-sm text-muted-foreground">Level {partner?.level}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                {partner?.bio || 'No bio available'}
              </p>
            </CardContent>
          </Card>

          {/* Session Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center space-x-2">
                <BookOpen className="w-4 h-4" />
                <span>Session Notes</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-medium text-foreground">Topic:</span>
                  <p className="text-muted-foreground">{session.skill}</p>
                </div>
                <div>
                  <span className="font-medium text-foreground">Description:</span>
                  <p className="text-muted-foreground">
                    {session.description || 'No description provided'}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-foreground">Duration:</span>
                  <p className="text-muted-foreground">{session.duration} minutes</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Chat (Placeholder) */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center space-x-2">
                <MessageSquare className="w-4 h-4" />
                <span>Chat</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center text-muted-foreground py-8">
                <MessageSquare className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm">Chat feature coming soon</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
