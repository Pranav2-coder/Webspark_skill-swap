import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Wand2, Heart, Handshake, Star } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { dummyUsers } from '@/data/dummy';
import { useUser } from '@/context/UserContext';
import { useToast } from '@/hooks/use-toast';

export default function SkillMatcher() {
  const { user } = useUser();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [level, setLevel] = useState('all');

  // Filter users based on search criteria
  const filteredUsers = dummyUsers.filter(u => {
    if (u.id === user?.id) return false;
    
    const matchesSearch = searchTerm === '' || 
      u.skillsOffered.some(skill => 
        skill.toLowerCase().includes(searchTerm.toLowerCase())
      );
    
    const matchesCategory = category === 'all' || 
      u.skillsOffered.some(skill => {
        switch (category) {
          case 'programming': return ['React', 'JavaScript', 'Python', 'Node.js', 'TypeScript'].includes(skill);
          case 'design': return ['Figma', 'Design Systems', 'Prototyping', 'User Research'].includes(skill);
          case 'languages': return false; // No language skills in dummy data
          case 'business': return false; // No business skills in dummy data
          default: return true;
        }
      });

    return matchesSearch && matchesCategory;
  });

  const handleConnect = (partnerId: string, partnerName: string) => {
    toast({
      title: "Connection Request Sent!",
      description: `Your request to connect with ${partnerName} has been sent.`,
    });
  };

  const handleFavorite = (partnerId: string, partnerName: string) => {
    toast({
      title: "Added to Favorites",
      description: `${partnerName} has been added to your favorites.`,
    });
  };

  const getRatingStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating / 20); // Convert to 5-star scale
    const hasHalfStar = (rating % 20) >= 10;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />);
    }
    
    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-3 h-3 fill-yellow-400/50 text-yellow-400" />);
    }
    
    const remainingStars = 5 - stars.length;
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-3 h-3 text-gray-300" />);
    }
    
    return stars;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2" data-testid="text-page-title">
          AI Skill Matcher
        </h2>
        <p className="text-muted-foreground">
          Find the perfect learning partner based on your skills and interests
        </p>
      </div>

      {/* Search Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Wand2 className="w-5 h-5" />
            <span>What do you want to learn?</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <Input
              placeholder="Search skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              data-testid="input-search-skills"
            />
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger data-testid="select-category">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="programming">Programming</SelectItem>
                <SelectItem value="design">Design</SelectItem>
                <SelectItem value="languages">Languages</SelectItem>
                <SelectItem value="business">Business</SelectItem>
              </SelectContent>
            </Select>
            <Select value={level} onValueChange={setLevel}>
              <SelectTrigger data-testid="select-level">
                <SelectValue placeholder="All Levels" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-find-matches">
            <Wand2 className="w-4 h-4 mr-2" />
            Find Matches
          </Button>
        </CardContent>
      </Card>

      {/* Matched Partners */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((partner, index) => (
          <Card key={partner.id} className="hover:shadow-lg transition-shadow" data-testid={`card-partner-${index}`}>
            <CardContent className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={partner.profilePicture || undefined} alt={partner.displayName} />
                  <AvatarFallback>{partner.displayName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-semibold text-foreground" data-testid={`text-partner-name-${index}`}>
                    {partner.displayName}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {partner.skillsOffered[0] || 'Skill Sharer'}
                  </p>
                  <div className="flex items-center space-x-1 mt-1">
                    <div className="flex">
                      {getRatingStars(partner.rating)}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      ({(partner.rating / 20).toFixed(1)})
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="mb-4">
                <p className="text-sm text-muted-foreground mb-2">Teaches:</p>
                <div className="flex flex-wrap gap-2">
                  {partner.skillsOffered.slice(0, 3).map((skill, skillIndex) => (
                    <Badge 
                      key={skill} 
                      className="skill-tag text-white text-xs"
                      data-testid={`badge-teaches-${index}-${skillIndex}`}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-muted-foreground mb-2">Wants to learn:</p>
                <div className="flex flex-wrap gap-2">
                  {partner.skillsWanted.slice(0, 2).map((skill, skillIndex) => (
                    <Badge 
                      key={skill} 
                      variant="outline" 
                      className="text-xs"
                      data-testid={`badge-wants-${index}-${skillIndex}`}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex space-x-2">
                <Button
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => handleConnect(partner.id, partner.displayName)}
                  data-testid={`button-connect-${index}`}
                >
                  <Handshake className="w-4 h-4 mr-1" />
                  Connect
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleFavorite(partner.id, partner.displayName)}
                  data-testid={`button-favorite-${index}`}
                >
                  <Heart className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Wand2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No matches found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria to find more learning partners.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
