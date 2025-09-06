import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Coins, Star, Gem } from 'lucide-react';
import { StoreItem } from '@shared/schema';

interface StoreItemProps {
  item: StoreItem;
  onPurchase: (item: StoreItem) => void;
}

export function StoreItemComponent({ item, onPurchase }: StoreItemProps) {
  const getIcon = () => {
    if (item.credits && item.credits <= 10) return <Coins className="text-2xl" />;
    if (item.credits && item.credits <= 20) return <Star className="text-2xl" />;
    return <Gem className="text-2xl" />;
  };

  const getIconColor = () => {
    if (item.credits && item.credits <= 10) return 'bg-primary text-primary-foreground';
    if (item.credits && item.credits <= 20) return 'bg-accent text-accent-foreground';
    return 'bg-secondary text-white';
  };

  const formatPrice = (price: number) => {
    return `$${(price / 100).toFixed(2)}`;
  };

  const getOriginalPrice = (price: number) => {
    // Simulate discounted pricing
    return price * 1.2;
  };

  return (
    <Card className={`hover:shadow-lg transition-shadow relative ${item.isPopular ? 'border-accent' : ''}`}>
      {item.isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-accent text-accent-foreground px-3 py-1">
            Most Popular
          </Badge>
        </div>
      )}
      
      <CardContent className="p-6">
        <div className="text-center">
          <div className={`rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 ${getIconColor()}`}>
            {getIcon()}
          </div>
          
          <h4 className="text-xl font-bold text-foreground mb-2" data-testid="text-item-name">
            {item.name}
          </h4>
          
          {item.credits && (
            <p className="text-3xl font-bold text-secondary mb-2" data-testid="text-item-credits">
              {item.credits} Credits
            </p>
          )}
          
          <p className="text-muted-foreground mb-4" data-testid="text-item-description">
            {item.description}
          </p>
          
          <div className="mb-4">
            <p className="text-2xl font-bold text-foreground" data-testid="text-item-price">
              {formatPrice(item.price)}
            </p>
            {item.isPopular && (
              <p className="text-sm text-muted-foreground line-through">
                {formatPrice(getOriginalPrice(item.price))}
              </p>
            )}
          </div>
          
          <Button
            className={`w-full py-3 ${getIconColor()} hover:opacity-90`}
            onClick={() => onPurchase(item)}
            data-testid={`button-purchase-${item.id}`}
          >
            Purchase
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
