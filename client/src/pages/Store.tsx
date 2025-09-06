import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Coins, Zap, Gift, Shield } from 'lucide-react';
import { useUser } from '@/context/UserContext';
import { useToast } from '@/hooks/use-toast';
import { StoreItemComponent } from '@/components/StoreItem';
import { dummyStoreItems } from '@/data/dummy';
import { StoreItem } from '@shared/schema';

export default function Store() {
  const { user, addCredits } = useUser();
  const { toast } = useToast();

  const handlePurchase = (item: StoreItem) => {
    // Simulate successful purchase
    if (item.credits) {
      addCredits(item.credits);
    }
    
    toast({
      title: "Purchase Successful!",
      description: `You've purchased ${item.name}${item.credits ? ` and received ${item.credits} credits` : ''}`,
    });
  };

  const handleClaimOffer = (offerType: string) => {
    toast({
      title: "Offer Claimed!",
      description: `${offerType} offer has been applied to your account`,
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2" data-testid="text-page-title">
          SkillSwap Store
        </h2>
        <p className="text-muted-foreground">
          Purchase credits to unlock more learning opportunities
        </p>
      </div>

      {/* Current Balance */}
      <Card className="bg-gradient-to-r from-secondary to-accent text-white border-0">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Your Balance</h3>
              <p className="text-3xl font-bold mb-2" data-testid="text-current-balance">
                {user?.credits || 0} Credits
              </p>
              <p className="text-sm opacity-90">
                Enough for {user?.credits || 0} learning sessions
              </p>
            </div>
            <div className="text-6xl opacity-50">
              <Coins className="w-16 h-16" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Credit Packages */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-foreground mb-4">Credit Packages</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dummyStoreItems.map((item, index) => (
            <StoreItemComponent 
              key={item.id} 
              item={item} 
              onPurchase={handlePurchase}
            />
          ))}
        </div>
      </div>

      {/* Bonus Offers */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-foreground mb-4">Bonus Offers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-3">
                <Gift className="w-6 h-6" />
                <h4 className="text-xl font-bold">First Purchase Bonus</h4>
              </div>
              <p className="mb-4 opacity-90">
                Get 5 extra credits with your first purchase of any package!
              </p>
              <Button
                variant="secondary"
                onClick={() => handleClaimOffer('First Purchase Bonus')}
                data-testid="button-claim-first-purchase"
              >
                Claim Offer
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-secondary to-primary text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-3">
                <Zap className="w-6 h-6" />
                <h4 className="text-xl font-bold">Streak Bonus</h4>
              </div>
              <p className="mb-4 opacity-90">
                Maintain a 7-day streak to earn 3 bonus credits every week!
              </p>
              <Button
                variant="secondary"
                onClick={() => handleClaimOffer('Streak Bonus')}
                data-testid="button-claim-streak-bonus"
              >
                Learn More
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Premium Subscription Teaser */}
      <Card className="border-accent bg-accent/5">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-foreground mb-1">Go Premium</h4>
                <p className="text-muted-foreground">
                  Unlimited credits, priority matching, and exclusive features
                </p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground mb-1">$9.99</p>
              <p className="text-sm text-muted-foreground">per month</p>
              <Button className="mt-2" data-testid="button-upgrade-premium">
                Upgrade Now
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                  <Coins className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Earned from Teaching</p>
                  <p className="text-sm text-muted-foreground">Python Basics session</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-secondary">+1 Credit</p>
                <p className="text-sm text-muted-foreground">2 hours ago</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Coins className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Used for Learning</p>
                  <p className="text-sm text-muted-foreground">React Hooks session</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-destructive">-1 Credit</p>
                <p className="text-sm text-muted-foreground">1 day ago</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <Gift className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Streak Bonus</p>
                  <p className="text-sm text-muted-foreground">7-day streak reward</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-accent">+3 Credits</p>
                <p className="text-sm text-muted-foreground">3 days ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Accepted Payment Methods</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-6 text-muted-foreground mb-4">
            <div className="text-2xl">💳</div>
            <div className="text-2xl">🏦</div>
            <div className="text-2xl">📱</div>
            <div className="text-2xl">💰</div>
            <span className="text-sm">Visa, Mastercard, PayPal, Apple Pay, Google Pay</span>
          </div>
          <p className="text-sm text-muted-foreground">
            All transactions are secure and encrypted. 30-day money-back guarantee.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
