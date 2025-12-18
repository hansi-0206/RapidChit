import React from 'react';
import { Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useWeb3 } from '@/contexts/Web3Context';

const RoundStatus: React.FC = () => {
  const { state } = useWeb3();

  const statusConfig = {
    waiting: {
      icon: Clock,
      label: 'Waiting for Contributions',
      description: 'Participants need to contribute before distribution',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/30',
    },
    ready: {
      icon: CheckCircle2,
      label: 'Ready for Distribution',
      description: 'All contributions received, pool can be distributed',
      color: 'text-mint-dark',
      bgColor: 'bg-mint/30',
      borderColor: 'border-mint-dark/30',
    },
    distributed: {
      icon: AlertCircle,
      label: 'Round Complete',
      description: 'Pool has been distributed to the recipient',
      color: 'text-accent-foreground',
      bgColor: 'bg-accent/30',
      borderColor: 'border-accent/30',
    },
  };

  const currentStatus = statusConfig[state.roundStatus];
  const StatusIcon = currentStatus.icon;

  const formatAddress = (address: string | null) => {
    if (!address) return 'Not assigned';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const contributedCount = state.participants.filter(p => p.hasContributed).length;

  return (
    <Card className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <RotateCw className="w-5 h-5 text-primary" />
          Round {state.currentRound} Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Status Badge */}
        <div className={`p-4 rounded-xl ${currentStatus.bgColor} border ${currentStatus.borderColor}`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg bg-card flex items-center justify-center`}>
              <StatusIcon className={`w-5 h-5 ${currentStatus.color}`} />
            </div>
            <div>
              <p className={`font-semibold ${currentStatus.color}`}>{currentStatus.label}</p>
              <p className="text-sm text-muted-foreground">{currentStatus.description}</p>
            </div>
          </div>
        </div>

        {/* Current Recipient */}
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Current Recipient</p>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 border border-border/50">
            <div className="w-10 h-10 rounded-full gradient-button flex items-center justify-center">
              <span className="text-sm font-bold text-primary-foreground">
                {state.currentRound}
              </span>
            </div>
            <div>
              <p className="font-mono text-sm font-medium text-foreground">
                {formatAddress(state.currentRecipient)}
              </p>
              <p className="text-xs text-muted-foreground">
                Will receive {(state.contributionAmount * state.poolSize).toFixed(2)} ETH
              </p>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Contributions Progress</span>
            <span className="font-medium text-foreground">
              {contributedCount}/{state.participants.length} contributed
            </span>
          </div>
          <div className="h-3 rounded-full bg-secondary overflow-hidden">
            <div
              className="h-full gradient-mint rounded-full transition-all duration-500"
              style={{
                width: state.participants.length > 0 
                  ? `${(contributedCount / state.participants.length) * 100}%`
                  : '0%'
              }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Missing import
import { RotateCw } from 'lucide-react';

export default RoundStatus;
