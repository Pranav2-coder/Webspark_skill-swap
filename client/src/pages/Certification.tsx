import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Award, 
  BookOpen, 
  Clock, 
  Users, 
  Star,
  CheckCircle,
  Lock,
  Trophy,
  Download,
  Share
} from 'lucide-react';
import { useUser } from '@/context/UserContext';
import { useToast } from '@/hooks/use-toast';

export default function Certification() {
  const { user } = useUser();
  const { toast } = useToast();
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  const certifications = [
    {
      id: 'react-fundamentals',
      title: 'React Fundamentals',
      description: 'Master the basics of React including components, state, and props',
      category: 'Programming',
      price: 2999, // in cents
      duration: '4-6 weeks',
      sessions: 8,
      difficulty: 'Beginner',
      enrolled: 234,
      rating: 4.8,
      skills: ['React', 'JavaScript', 'JSX', 'State Management'],
      progress: 75,
      isEnrolled: true,
      isCompleted: false,
    },
    {
      id: 'python-mentor',
      title: 'Certified Python Mentor',
      description: 'Become a certified mentor in Python programming',
      category: 'Programming',
      price: 4999,
      duration: '6-8 weeks',
      sessions: 12,
      difficulty: 'Intermediate',
      enrolled: 189,
      rating: 4.9,
      skills: ['Python', 'Data Structures', 'Algorithms', 'Teaching'],
      progress: 0,
      isEnrolled: false,
      isCompleted: false,
    },
    {
      id: 'ui-ux-design',
      title: 'UI/UX Design Professional',
      description: 'Complete certification in user interface and experience design',
      category: 'Design',
      price: 5999,
      duration: '8-10 weeks',
      sessions: 15,
      difficulty: 'Advanced',
      enrolled: 156,
      rating: 4.7,
      skills: ['Figma', 'Design Systems', 'User Research', 'Prototyping'],
      progress: 100,
      isEnrolled: true,
      isCompleted: true,
    },
    {
      id: 'data-science',
      title: 'Data Science Specialist',
      description: 'Comprehensive certification in data analysis and machine learning',
      category: 'Data Science',
      price: 7999,
      duration: '10-12 weeks',
      sessions: 20,
      difficulty: 'Advanced',
      enrolled: 98,
      rating: 4.9,
      skills: ['Python', 'Machine Learning', 'Statistics', 'Data Visualization'],
      progress: 0,
      isEnrolled: false,
      isCompleted: false,
    },
  ];

  const handleEnroll = (certId: string, title: string, price: number) => {
    toast({
      title: "Enrollment Successful!",
      description: `You've enrolled in ${title}. Your learning journey begins now!`,
    });
  };

  const handleDownloadCertificate = (title: string) => {
    toast({
      title: "Certificate Downloaded",
      description: `Your ${title} certificate has been downloaded`,
    });
  };

  const handleShareCertificate = (title: string) => {
    toast({
      title: "Certificate Shared",
      description: `Your ${title} certificate has been shared to your profile`,
    });
  };

  const formatPrice = (price: number) => {
    return `$${(price / 100).toFixed(2)}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Programming': return 'bg-blue-100 text-blue-800';
      case 'Design': return 'bg-purple-100 text-purple-800';
      case 'Data Science': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2" data-testid="text-page-title">
          Professional Certifications
        </h2>
        <p className="text-muted-foreground">
          Earn industry-recognized certifications to validate your skills
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 text-center">
            <Award className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground mb-1" data-testid="text-available-certs">
              {certifications.length}
            </div>
            <div className="text-sm text-muted-foreground">Available Certifications</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <BookOpen className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground mb-1" data-testid="text-enrolled-certs">
              {certifications.filter(c => c.isEnrolled).length}
            </div>
            <div className="text-sm text-muted-foreground">Enrolled</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Trophy className="w-8 h-8 text-secondary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground mb-1" data-testid="text-completed-certs">
              {certifications.filter(c => c.isCompleted).length}
            </div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground mb-1" data-testid="text-total-learners">
              677
            </div>
            <div className="text-sm text-muted-foreground">Total Learners</div>
          </CardContent>
        </Card>
      </div>

      {/* My Certifications */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Trophy className="w-5 h-5" />
            <span>My Certifications</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.filter(cert => cert.isEnrolled).map((cert, index) => (
              <Card key={cert.id} className="border border-primary/20 bg-primary/5">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-bold text-foreground mb-1">{cert.title}</h4>
                      <Badge className={getCategoryColor(cert.category)} variant="secondary">
                        {cert.category}
                      </Badge>
                    </div>
                    {cert.isCompleted ? (
                      <CheckCircle className="w-6 h-6 text-secondary" />
                    ) : (
                      <Clock className="w-6 h-6 text-accent" />
                    )}
                  </div>

                  {cert.isCompleted ? (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-1">
                        <Trophy className="w-4 h-4 text-accent" />
                        <span className="text-sm font-medium text-foreground">Certificate Earned!</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleDownloadCertificate(cert.title)}
                          data-testid={`button-download-${index}`}
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleShareCertificate(cert.title)}
                          data-testid={`button-share-${index}`}
                        >
                          <Share className="w-4 h-4 mr-1" />
                          Share
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium text-foreground">{cert.progress}%</span>
                      </div>
                      <Progress value={cert.progress} className="h-2" />
                      <p className="text-sm text-muted-foreground">
                        {cert.sessions - Math.floor(cert.sessions * cert.progress / 100)} sessions remaining
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Available Certifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {certifications.map((cert, index) => (
          <Card 
            key={cert.id} 
            className={`hover:shadow-lg transition-shadow ${cert.isCompleted ? 'opacity-75' : ''}`}
            data-testid={`card-certification-${index}`}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-xl font-bold text-foreground">{cert.title}</h3>
                    {cert.isCompleted && <CheckCircle className="w-5 h-5 text-secondary" />}
                    {cert.isEnrolled && !cert.isCompleted && <Clock className="w-5 h-5 text-accent" />}
                  </div>
                  <p className="text-muted-foreground mb-3">{cert.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge className={getCategoryColor(cert.category)}>
                      {cert.category}
                    </Badge>
                    <Badge className={getDifficultyColor(cert.difficulty)}>
                      {cert.difficulty}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{cert.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{cert.sessions} sessions</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{cert.enrolled} enrolled</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <span className="text-muted-foreground">{cert.rating}</span>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-muted-foreground mb-2">Skills you'll learn:</p>
                <div className="flex flex-wrap gap-1">
                  {cert.skills.map((skill, skillIndex) => (
                    <Badge 
                      key={skill} 
                      variant="outline" 
                      className="text-xs"
                      data-testid={`badge-skill-${index}-${skillIndex}`}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-foreground">
                  {formatPrice(cert.price)}
                </div>
                
                {cert.isCompleted ? (
                  <Button disabled className="bg-secondary text-white">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Completed
                  </Button>
                ) : cert.isEnrolled ? (
                  <Button disabled className="bg-accent text-accent-foreground">
                    <Clock className="w-4 h-4 mr-2" />
                    In Progress
                  </Button>
                ) : (
                  <Button 
                    onClick={() => handleEnroll(cert.id, cert.title, cert.price)}
                    data-testid={`button-enroll-${index}`}
                  >
                    Enroll Now
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Benefits Section */}
      <Card>
        <CardHeader>
          <CardTitle>Why Get Certified?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Industry Recognition</h4>
              <p className="text-sm text-muted-foreground">
                Our certifications are recognized by leading companies worldwide
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-secondary" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Expert Mentorship</h4>
              <p className="text-sm text-muted-foreground">
                Learn from industry experts with proven track records
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-accent" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Career Advancement</h4>
              <p className="text-sm text-muted-foreground">
                Boost your career with verified skills and credentials
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
