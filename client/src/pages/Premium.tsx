import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Crown, 
  Infinity, 
  Zap, 
  Shield, 
  Star, 
  Users, 
  Calendar,
  MessageSquare,
  Trophy,
  Check,
  X
} from 'lucide-react';
import { useUser } from '@/context/UserContext';
import { useToast } from '@/hooks/use-toast';

export default function Premium() {
  const { user } = useUser();
  const { toast } = useToast();

  const handleSubscribe = (plan: string) => {
    toast({
      title: "Subscription Started!",
      description: `Welcome to SkillSwap ${plan}! Your premium features are now active.`,
    });
  };

  const premiumFeatures = [
    {
      icon: <Infinity className="w-5 h-5" />,
      title: "Unlimited Credits",
      description: "Learn as much as you want without credit limitations",
      included: true,
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Priority Matching",
      description: "Get matched with top mentors faster",
      included: true,
    },
    {
      icon: <Trophy className="w-5 h-5" />,
      title: "Exclusive Badges",
      description: "Unlock premium badges and achievements",
      included: true,
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      title: "Advanced Scheduling",
      description: "Book sessions up to 30 days in advance",
      included: true,
    },
    {
      icon: <MessageSquare className="w-5 h-5" />,
      title: "Priority Support",
      description: "24/7 premium customer support",
      included: true,
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Exclusive Events",
      description: "Access to premium-only workshops and events",
      included: true,
    },
  ];

  const freeFeatures = [
    { name: "Basic Skill Matching", included: true },
    { name: "10 Credits per Month", included: true },
    { name: "Standard Sessions", included: true },
    { name: "Community Access", included: true },
    { name: "Basic Achievements", included: true },
    { name: "Priority Matching", included: false },
    { name: "Unlimited Credits", included: false },
    { name: "Exclusive Events", included: false },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex justify-center items-center space-x-3 mb-4">
          <Crown className="w-8 h-8 text-accent" />
          <h2 className="text-3xl font-bold text-foreground" data-testid="text-page-title">
            SkillSwap Premium
          </h2>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Unlock the full potential of skill sharing with premium features designed for serious learners
        </p>
      </div>

      {/* Current Status */}
      {user?.isPremium ? (
        <Card className="border-accent bg-accent/5">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                <Crown className="w-8 h-8 text-accent-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">You're Premium!</h3>
                <p className="text-muted-foreground">
                  Enjoying all premium features since joining
                </p>
              </div>
              <div className="ml-auto">
                <Badge className="bg-accent text-accent-foreground">Active</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-primary bg-primary/5">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">Upgrade to Premium</h3>
                <p className="text-muted-foreground">
                  Join thousands of premium members accelerating their learning
                </p>
              </div>
              <Button 
                size="lg" 
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => handleSubscribe('Premium')}
                data-testid="button-upgrade-now"
              >
                <Crown className="w-4 h-4 mr-2" />
                Upgrade Now
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pricing Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Free Plan */}
        <Card className="relative">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-muted-foreground" />
            </div>
            <CardTitle className="text-xl">Free</CardTitle>
            <div className="text-3xl font-bold text-foreground">$0</div>
            <p className="text-sm text-muted-foreground">Perfect for getting started</p>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 mb-6">
              {freeFeatures.map((feature, index) => (
                <li key={index} className="flex items-center space-x-2">
                  {feature.included ? (
                    <Check className="w-4 h-4 text-secondary" />
                  ) : (
                    <X className="w-4 h-4 text-muted-foreground" />
                  )}
                  <span className={feature.included ? "text-foreground" : "text-muted-foreground"}>
                    {feature.name}
                  </span>
                </li>
              ))}
            </ul>
            <Button 
              variant="outline" 
              className="w-full"
              disabled={!user?.isPremium}
              data-testid="button-current-plan"
            >
              {!user?.isPremium ? "Current Plan" : "Downgrade"}
            </Button>
          </CardContent>
        </Card>

        {/* Premium Plan */}
        <Card className="relative border-accent scale-105">
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <Badge className="bg-accent text-accent-foreground px-4 py-1">
              Most Popular
            </Badge>
          </div>
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <Crown className="w-8 h-8 text-accent-foreground" />
            </div>
            <CardTitle className="text-xl">Premium</CardTitle>
            <div className="text-3xl font-bold text-foreground">$9.99</div>
            <p className="text-sm text-muted-foreground">per month</p>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 mb-6">
              {premiumFeatures.map((feature, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="text-accent mt-0.5">{feature.icon}</div>
                  <div>
                    <p className="font-medium text-foreground">{feature.title}</p>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Button 
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={() => handleSubscribe('Premium')}
              disabled={user?.isPremium}
              data-testid="button-subscribe-premium"
            >
              {user?.isPremium ? "Current Plan" : "Subscribe Now"}
            </Button>
          </CardContent>
        </Card>

        {/* Enterprise Plan */}
        <Card className="relative">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary-foreground" />
            </div>
            <CardTitle className="text-xl">Enterprise</CardTitle>
            <div className="text-3xl font-bold text-foreground">$99</div>
            <p className="text-sm text-muted-foreground">per month</p>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-secondary" />
                <span className="text-foreground">All Premium features</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-secondary" />
                <span className="text-foreground">Team management</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-secondary" />
                <span className="text-foreground">Custom branding</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-secondary" />
                <span className="text-foreground">Analytics dashboard</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-secondary" />
                <span className="text-foreground">Dedicated support</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-secondary" />
                <span className="text-foreground">Custom integrations</span>
              </li>
            </ul>
            <Button 
              variant="outline" 
              className="w-full"
              data-testid="button-contact-sales"
            >
              Contact Sales
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Feature Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Feature Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Feature</th>
                  <th className="text-center py-3 px-4">Free</th>
                  <th className="text-center py-3 px-4">Premium</th>
                  <th className="text-center py-3 px-4">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="py-3 px-4 font-medium">Monthly Credits</td>
                  <td className="text-center py-3 px-4">10</td>
                  <td className="text-center py-3 px-4">
                    <Infinity className="w-4 h-4 mx-auto text-accent" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <Infinity className="w-4 h-4 mx-auto text-accent" />
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Priority Matching</td>
                  <td className="text-center py-3 px-4">
                    <X className="w-4 h-4 mx-auto text-muted-foreground" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <Check className="w-4 h-4 mx-auto text-secondary" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <Check className="w-4 h-4 mx-auto text-secondary" />
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Advanced Scheduling</td>
                  <td className="text-center py-3 px-4">7 days</td>
                  <td className="text-center py-3 px-4">30 days</td>
                  <td className="text-center py-3 px-4">90 days</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Support</td>
                  <td className="text-center py-3 px-4">Community</td>
                  <td className="text-center py-3 px-4">Priority</td>
                  <td className="text-center py-3 px-4">Dedicated</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Testimonials */}
      <Card>
        <CardHeader>
          <CardTitle>What Premium Members Say</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-muted rounded-lg p-6">
              <div className="flex items-center space-x-1 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-foreground mb-4 italic">
                "Premium has completely transformed my learning experience. The unlimited credits 
                and priority matching have helped me learn faster than ever!"
              </p>
              <p className="text-sm text-muted-foreground">- Sarah, Software Developer</p>
            </div>
            
            <div className="bg-muted rounded-lg p-6">
              <div className="flex items-center space-x-1 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-foreground mb-4 italic">
                "The exclusive events and premium support make it worth every penny. 
                I've connected with amazing mentors I wouldn't have found otherwise."
              </p>
              <p className="text-sm text-muted-foreground">- Michael, Product Manager</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
