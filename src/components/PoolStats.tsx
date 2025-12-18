import React from 'react';
import { Users, Coins, RotateCw, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useWeb3 } from '@/contexts/Web3Context';

const PoolStats: React.FC = () => {
  const { state } = useWeb3();

  const stats = [
    {
      icon: Users,
      label: 'Participants',
      value: `${state.participants.length}/${state.poolSize}`,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Coins,
      label: 'Contribution',
      value: `${state.contributionAmount} ETH`,
      color: 'text-mint-dark',
      bgColor: 'bg-mint/30',
    },
    {
      icon: RotateCw,
      label: 'Current Round',
      value: `${state.currentRound}/${state.totalRounds}`,
      color: 'text-warm-brown',
      bgColor: 'bg-peach/30',
    },
    {
      icon: Target,
      label: 'Pool Total',
      value: `${(state.contributionAmount * state.poolSize).toFixed(2)} ETH`,
      color: 'text-accent-foreground',
      bgColor: 'bg-accent/30',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card
          key={stat.label}
          className="animate-fade-up hover:shadow-glow transition-all duration-300"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                  {stat.value}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default PoolStats;
