import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Image, 
  Video, 
  BarChart3, 
  Heart, 
  MessageCircle, 
  Share, 
  Plus,
  Users,
  Calendar,
  Trophy
} from 'lucide-react';
import { useUser } from '@/context/UserContext';
import { useToast } from '@/hooks/use-toast';
import { dummyCommunityPosts, dummyUsers } from '@/data/dummy';

export default function Community() {
  const { user } = useUser();
  const { toast } = useToast();
  const [newPost, setNewPost] = useState('');

  const handleCreatePost = () => {
    if (!newPost.trim()) {
      toast({
        title: "Please write something",
        description: "Your post cannot be empty",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Post Created!",
      description: "Your post has been shared with the community",
    });
    setNewPost('');
  };

  const handleLike = (postId: string) => {
    toast({
      title: "Post Liked!",
      description: "You liked this post",
    });
  };

  const handleComment = (postId: string) => {
    toast({
      title: "Comment Feature",
      description: "Comments feature coming soon!",
    });
  };

  const handleShare = (postId: string) => {
    toast({
      title: "Post Shared!",
      description: "Post shared to your network",
    });
  };

  const handleJoinChallenge = () => {
    toast({
      title: "Challenge Joined!",
      description: "You've joined the Data Visualization Challenge",
    });
  };

  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2" data-testid="text-page-title">
          Community
        </h2>
        <p className="text-muted-foreground">
          Connect with fellow skill sharers and join exciting challenges
        </p>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 text-center">
            <Users className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground mb-1" data-testid="text-active-members">
              {dummyUsers.length}
            </div>
            <div className="text-sm text-muted-foreground">Active Members</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <MessageCircle className="w-8 h-8 text-secondary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground mb-1" data-testid="text-total-posts">
              {dummyCommunityPosts.length + 15}
            </div>
            <div className="text-sm text-muted-foreground">Posts This Week</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Trophy className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground mb-1" data-testid="text-active-challenges">
              3
            </div>
            <div className="text-sm text-muted-foreground">Active Challenges</div>
          </CardContent>
        </Card>
      </div>

      {/* Create Post */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start space-x-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src={user?.profilePicture || undefined} alt={user?.displayName} />
              <AvatarFallback>{user?.displayName?.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Textarea
                placeholder="Share your learning journey, ask questions, or celebrate achievements..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                rows={3}
                className="resize-none"
                data-testid="textarea-new-post"
              />
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center space-x-4">
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    <Image className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    <Video className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                    <BarChart3 className="w-4 h-4" />
                  </Button>
                </div>
                <Button 
                  onClick={handleCreatePost}
                  disabled={!newPost.trim()}
                  data-testid="button-create-post"
                >
                  Post
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Community Feed */}
      <div className="space-y-6">
        {/* Featured Challenge */}
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src={dummyUsers[2]?.profilePicture || undefined} alt={dummyUsers[2]?.displayName} />
                <AvatarFallback>{dummyUsers[2]?.displayName?.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h4 className="font-semibold text-foreground">{dummyUsers[2]?.displayName}</h4>
                  <Badge className="bg-purple-600 text-white text-xs">Data Scientist</Badge>
                  <span className="text-sm text-muted-foreground">1 day ago</span>
                </div>
                
                <p className="text-foreground mb-4">
                  Starting a new weekly challenge: "Data Visualization Masters" 📊 Who wants to join me in creating beautiful charts and dashboards? We'll cover everything from basic plots to interactive visualizations!
                </p>
                
                <div className="bg-gradient-to-r from-primary/10 to-purple-600/10 border border-primary/20 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-semibold text-foreground flex items-center space-x-2">
                        <BarChart3 className="w-4 h-4" />
                        <span>Data Visualization Challenge</span>
                      </h5>
                      <p className="text-sm text-muted-foreground">Weekly • 7 days left</p>
                      <p className="text-sm text-muted-foreground">12 participants joined</p>
                    </div>
                    <Button 
                      onClick={handleJoinChallenge}
                      data-testid="button-join-challenge"
                    >
                      Join Challenge
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6 text-muted-foreground">
                  <button 
                    className="flex items-center space-x-2 hover:text-accent transition-colors"
                    onClick={() => handleLike('challenge-post')}
                    data-testid="button-like-challenge"
                  >
                    <Heart className="w-4 h-4" />
                    <span>18</span>
                  </button>
                  <button 
                    className="flex items-center space-x-2 hover:text-primary transition-colors"
                    onClick={() => handleComment('challenge-post')}
                    data-testid="button-comment-challenge"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>5</span>
                  </button>
                  <button 
                    className="flex items-center space-x-2 hover:text-secondary transition-colors"
                    onClick={() => handleShare('challenge-post')}
                    data-testid="button-share-challenge"
                  >
                    <Share className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Regular Posts */}
        {dummyCommunityPosts.map((post, index) => {
          const author = dummyUsers.find(u => u.id === post.userId);
          return (
            <Card key={post.id} data-testid={`card-post-${index}`}>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={author?.profilePicture || undefined} alt={author?.displayName} />
                    <AvatarFallback>{author?.displayName?.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold text-foreground">{author?.displayName}</h4>
                      <Badge className="bg-primary text-primary-foreground text-xs">
                        {author?.skillsOffered[0] || 'Skill Sharer'}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {getTimeAgo(post.createdAt)}
                      </span>
                    </div>
                    
                    <p className="text-foreground mb-4">{post.content}</p>
                    
                    {post.imageUrl && (
                      <img 
                        src={post.imageUrl} 
                        alt="Post content" 
                        className="w-full h-48 object-cover rounded-lg mb-4"
                      />
                    )}

                    {/* Achievement Badge for second post */}
                    {index === 1 && (
                      <div className="bg-gradient-to-r from-accent/10 to-secondary/10 border border-accent/20 rounded-lg p-4 mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="bg-accent text-accent-foreground rounded-full p-3 badge-glow">
                            <Trophy className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">Master Teacher Badge Earned!</p>
                            <p className="text-sm text-muted-foreground">Complete 50 teaching sessions</p>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex items-center space-x-6 text-muted-foreground">
                      <button 
                        className="flex items-center space-x-2 hover:text-accent transition-colors"
                        onClick={() => handleLike(post.id)}
                        data-testid={`button-like-${index}`}
                      >
                        <Heart className="w-4 h-4" />
                        <span>{post.likes}</span>
                      </button>
                      <button 
                        className="flex items-center space-x-2 hover:text-primary transition-colors"
                        onClick={() => handleComment(post.id)}
                        data-testid={`button-comment-${index}`}
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{post.comments}</span>
                      </button>
                      <button 
                        className="flex items-center space-x-2 hover:text-secondary transition-colors"
                        onClick={() => handleShare(post.id)}
                        data-testid={`button-share-${index}`}
                      >
                        <Share className="w-4 h-4" />
                        <span>Share</span>
                      </button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Active Challenges Sidebar */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Trophy className="w-5 h-5" />
            <span>Active Challenges</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="font-medium text-foreground">Code Review Masters</p>
                <p className="text-sm text-muted-foreground">3 days left • 24 participants</p>
              </div>
              <Badge variant="outline">Coding</Badge>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="font-medium text-foreground">UI/UX Design Sprint</p>
                <p className="text-sm text-muted-foreground">5 days left • 18 participants</p>
              </div>
              <Badge variant="outline">Design</Badge>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="font-medium text-foreground">Language Exchange Week</p>
                <p className="text-sm text-muted-foreground">2 days left • 31 participants</p>
              </div>
              <Badge variant="outline">Languages</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
