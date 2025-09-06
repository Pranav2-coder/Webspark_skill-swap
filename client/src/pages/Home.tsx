import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowLeftRight, 
  Zap, 
  Users, 
  Trophy,
  Search,
  Clock,
  Star
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const { toast } = useToast();

  const handleGetStarted = () => {
    toast({
      title: "Welcome to SkillSwap! 🎉",
      description: "Ready to begin your skill-sharing journey? Sign up is quick and easy!",
      duration: 4000,
    });
  };

  const handleLearnMore = () => {
    toast({
      title: "How SkillSwap Works ✨",
      description: "Discover how our time-banking system connects learners and teachers worldwide.",
      duration: 4000,
    });
  };

  const handleFeatureClick = (feature: string) => {
    toast({
      title: `${feature} Feature`,
      description: `Learn more about how ${feature} enhances your SkillSwap experience!`,
      duration: 3000,
    });
  };

  return (
    <div className="min-h-screen bg-background fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="absolute inset-0 bg-grid-black/[0.02] bg-[size:50px_50px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            {/* Logo */}
            <div className="flex justify-center items-center space-x-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-purple-600 rounded-2xl flex items-center justify-center">
                <ArrowLeftRight className="text-primary-foreground text-xl" />
              </div>
              <h1 className="text-4xl font-bold text-foreground">SkillSwap</h1>
            </div>

            {/* Headline */}
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Swap Skills,{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Not Money
              </span>
            </h2>

            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
              Join the revolutionary platform where knowledge is currency. Teach what you know, 
              learn what you need, and build meaningful connections in our vibrant learning community.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link href="/signup">
                <Button 
                  size="lg" 
                  className="px-8 py-4 text-lg interactive-button gradient-button"
                  data-testid="button-signup"
                  onClick={handleGetStarted}
                >
                  Get Started Free
                </Button>
              </Link>
              <Link href="/login">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="px-8 py-4 text-lg interactive-button smooth-transition"
                  data-testid="button-login"
                  onClick={handleLearnMore}
                >
                  Sign In
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">10K+</div>
                <div className="text-sm text-muted-foreground">Active Learners</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-2">50K+</div>
                <div className="text-sm text-muted-foreground">Skills Shared</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">5K+</div>
                <div className="text-sm text-muted-foreground">Mentors</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">4.9</div>
                <div className="text-sm text-muted-foreground">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose SkillSwap?
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience learning like never before with our innovative features designed 
              to make skill sharing rewarding and engaging.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* AI Matching */}
            <Card className="text-center border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2">AI Matching</h4>
                <p className="text-muted-foreground">
                  Advanced algorithms match you with perfect learning partners based on skills, interests, and availability.
                </p>
              </CardContent>
            </Card>

            {/* Time Bank */}
            <Card className="text-center border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2">Time Bank</h4>
                <p className="text-muted-foreground">
                  Earn credits by teaching others, then spend them to learn new skills. Fair exchange for everyone.
                </p>
              </CardContent>
            </Card>

            {/* Gamification */}
            <Card className="text-center border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2">Gamification</h4>
                <p className="text-muted-foreground">
                  Level up, earn badges, maintain streaks, and compete on leaderboards while learning.
                </p>
              </CardContent>
            </Card>

            {/* Community */}
            <Card className="text-center border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2">Community</h4>
                <p className="text-muted-foreground">
                  Join challenges, share achievements, and connect with like-minded learners worldwide.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h3>
            <p className="text-lg text-muted-foreground">
              Get started in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h4 className="text-xl font-bold text-foreground mb-4">Create Your Profile</h4>
              <p className="text-muted-foreground">
                List the skills you can teach and the ones you want to learn. 
                Our AI will do the rest.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-secondary">2</span>
              </div>
              <h4 className="text-xl font-bold text-foreground mb-4">Get Matched</h4>
              <p className="text-muted-foreground">
                Connect with perfect learning partners and schedule sessions 
                that work for both of you.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-accent">3</span>
              </div>
              <h4 className="text-xl font-bold text-foreground mb-4">Start Learning</h4>
              <p className="text-muted-foreground">
                Earn credits by teaching, spend them learning, and level up 
                your skills together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Learning?
          </h3>
          <p className="text-xl text-white/90 mb-10">
            Join thousands of learners who are already swapping skills and growing together.
          </p>
          <Link href="/signup">
            <Button 
              size="lg" 
              variant="secondary"
              className="px-8 py-4 text-lg"
              data-testid="button-cta-signup"
            >
              Start Your Journey Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
