import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Plus, X, Save, Upload } from 'lucide-react';
import { useUser } from '@/context/UserContext';
import { useToast } from '@/hooks/use-toast';

export default function Profile() {
  const { user, updateProfile } = useUser();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    bio: user?.bio || '',
    skillsOffered: user?.skillsOffered || [],
    skillsWanted: user?.skillsWanted || [],
  });
  const [newSkillOffered, setNewSkillOffered] = useState('');
  const [newSkillWanted, setNewSkillWanted] = useState('');

  if (!user) return null;

  const handleSave = async () => {
    setLoading(true);
    try {
      updateProfile(formData);
      
      // In a real app, would make API call here
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Success!",
        description: "Profile updated successfully",
      });
      setEditing(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const addSkillOffered = () => {
    if (newSkillOffered.trim() && !formData.skillsOffered.includes(newSkillOffered.trim())) {
      setFormData(prev => ({
        ...prev,
        skillsOffered: [...prev.skillsOffered, newSkillOffered.trim()]
      }));
      setNewSkillOffered('');
    }
  };

  const removeSkillOffered = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skillsOffered: prev.skillsOffered.filter(s => s !== skill)
    }));
  };

  const addSkillWanted = () => {
    if (newSkillWanted.trim() && !formData.skillsWanted.includes(newSkillWanted.trim())) {
      setFormData(prev => ({
        ...prev,
        skillsWanted: [...prev.skillsWanted, newSkillWanted.trim()]
      }));
      setNewSkillWanted('');
    }
  };

  const removeSkillWanted = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skillsWanted: prev.skillsWanted.filter(s => s !== skill)
    }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-8">
          <div className="flex items-start space-x-6">
            <div className="relative">
              <Avatar className="w-24 h-24" data-testid="img-profile-avatar">
                <AvatarImage src={user.profilePicture || undefined} alt={user.displayName} />
                <AvatarFallback className="text-2xl">
                  {user.displayName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              {editing && (
                <Button
                  size="sm"
                  variant="outline"
                  className="absolute -bottom-2 -right-2 rounded-full p-2"
                  data-testid="button-upload-avatar"
                >
                  <Upload className="w-4 h-4" />
                </Button>
              )}
            </div>
            
            <div className="flex-1">
              {editing ? (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="displayName">Display Name</Label>
                    <Input
                      id="displayName"
                      value={formData.displayName}
                      onChange={(e) => setFormData(prev => ({ ...prev, displayName: e.target.value }))}
                      data-testid="input-display-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={formData.bio}
                      onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                      placeholder="Tell others about yourself..."
                      rows={3}
                      data-testid="textarea-bio"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="text-profile-name">
                    {user.displayName}
                  </h1>
                  <p className="text-muted-foreground mb-4">
                    Level {user.level} • {user.totalSessions} sessions completed
                  </p>
                  <p className="text-foreground" data-testid="text-profile-bio">
                    {user.bio || 'No bio available'}
                  </p>
                </>
              )}
              
              <div className="flex items-center space-x-4 mt-6">
                {editing ? (
                  <>
                    <Button 
                      onClick={handleSave} 
                      disabled={loading}
                      data-testid="button-save-profile"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {loading ? 'Saving...' : 'Save Changes'}
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setEditing(false)}
                      data-testid="button-cancel-edit"
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <Button 
                    onClick={() => setEditing(true)}
                    data-testid="button-edit-profile"
                  >
                    Edit Profile
                  </Button>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary" data-testid="text-profile-xp">
                  {user.xp}
                </div>
                <div className="text-sm text-muted-foreground">XP</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-secondary" data-testid="text-profile-credits">
                  {user.credits}
                </div>
                <div className="text-sm text-muted-foreground">Credits</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent" data-testid="text-profile-streak">
                  {user.streak}
                </div>
                <div className="text-sm text-muted-foreground">Streak</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Skills Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Skills I Offer */}
        <Card>
          <CardHeader>
            <CardTitle>Skills I Can Teach</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {formData.skillsOffered.map((skill, index) => (
                  <Badge 
                    key={skill} 
                    variant="secondary" 
                    className="text-sm px-3 py-1"
                    data-testid={`badge-skill-offered-${index}`}
                  >
                    {skill}
                    {editing && (
                      <button
                        onClick={() => removeSkillOffered(skill)}
                        className="ml-2 hover:text-destructive"
                        data-testid={`button-remove-skill-offered-${index}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </Badge>
                ))}
              </div>
              
              {editing && (
                <div className="flex space-x-2">
                  <Input
                    placeholder="Add a skill you can teach"
                    value={newSkillOffered}
                    onChange={(e) => setNewSkillOffered(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSkillOffered()}
                    data-testid="input-new-skill-offered"
                  />
                  <Button 
                    onClick={addSkillOffered} 
                    size="sm"
                    data-testid="button-add-skill-offered"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Skills I Want */}
        <Card>
          <CardHeader>
            <CardTitle>Skills I Want to Learn</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {formData.skillsWanted.map((skill, index) => (
                  <Badge 
                    key={skill} 
                    variant="outline" 
                    className="text-sm px-3 py-1"
                    data-testid={`badge-skill-wanted-${index}`}
                  >
                    {skill}
                    {editing && (
                      <button
                        onClick={() => removeSkillWanted(skill)}
                        className="ml-2 hover:text-destructive"
                        data-testid={`button-remove-skill-wanted-${index}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </Badge>
                ))}
              </div>
              
              {editing && (
                <div className="flex space-x-2">
                  <Input
                    placeholder="Add a skill you want to learn"
                    value={newSkillWanted}
                    onChange={(e) => setNewSkillWanted(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSkillWanted()}
                    data-testid="input-new-skill-wanted"
                  />
                  <Button 
                    onClick={addSkillWanted} 
                    size="sm"
                    data-testid="button-add-skill-wanted"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Badges */}
      <Card>
        <CardHeader>
          <CardTitle>Achievements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {user.badges.map((badge, index) => (
              <Badge 
                key={badge} 
                className="bg-gradient-to-r from-accent to-secondary text-white px-3 py-2"
                data-testid={`badge-achievement-${index}`}
              >
                🏆 {badge}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
