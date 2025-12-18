import React, { useState } from 'react';
import { Coins, Send, Loader2, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useWeb3 } from '@/contexts/Web3Context';

const ActionPanel: React.FC = () => {
  const { state, contribute, distributePool } = useWeb3();
  const [isContributing, setIsContributing] = useState(false);
  const [isDistributing, setIsDistributing] = useState(false);

  const currentUserParticipant = state.participants.find(
    p => p.address === state.walletAddress
  );
  const hasContributed = currentUserParticipant?.hasContributed ?? false;
  const isCurrentRecipient = state.walletAddress === state.currentRecipient;
  const canDistribute = state.roundStatus === 'ready' && isCurrentRecipient;

  const handleContribute = async () => {
    setIsContributing(true);
    await contribute();
    setIsContributing(false);
  };

  const handleDistribute = async () => {
    setIsDistributing(true);
    await distributePool();
    setIsDistributing(false);
  };

  if (!state.isConnected) {
    return (
      <Card className="animate-fade-up" style={{ animationDelay: '0.4s' }}>
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
            <Coins className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground mb-2">Connect your wallet to participate</p>
          <p className="text-sm text-muted-foreground/70">
            You'll need MetaMask or another Web3 wallet
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Contribution Card */}
      <Card className="animate-fade-up overflow-hidden" style={{ animationDelay: '0.4s' }}>
        <div className="gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-primary" />
              Contribute to Pool
            </CardTitle>
            <CardDescription>
              Contribute {state.contributionAmount} ETH to the current round
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl bg-card/50 border border-border/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Amount</span>
                <span className="font-display text-2xl font-bold text-foreground">
                  {state.contributionAmount} ETH
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Network</span>
                <span className="text-foreground">Ethereum Mainnet</span>
              </div>
            </div>

            <Button
              variant="wallet"
              size="lg"
              className="w-full"
              disabled={hasContributed || isContributing || !currentUserParticipant}
              onClick={handleContribute}
            >
              {isContributing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing...
                </>
              ) : hasContributed ? (
                <>
                  <Coins className="w-4 h-4" />
                  Already Contributed
                </>
              ) : !currentUserParticipant ? (
                'Register First'
              ) : (
                <>
                  <Coins className="w-4 h-4" />
                  Contribute {state.contributionAmount} ETH
                </>
              )}
            </Button>
          </CardContent>
        </div>
      </Card>

      {/* Distribution Card */}
      <Card 
        className={`animate-fade-up overflow-hidden ${canDistribute ? 'ring-2 ring-mint-dark/50' : ''}`}
        style={{ animationDelay: '0.5s' }}
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Send className="w-5 h-5 text-mint-dark" />
            Distribute Pool
          </CardTitle>
          <CardDescription>
            {isCurrentRecipient
              ? "You are the current round's recipient"
              : "Only the current recipient can distribute"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 rounded-xl bg-mint/10 border border-mint/30">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Pool Total</span>
              <span className="font-display text-2xl font-bold text-mint-dark">
                {(state.contributionAmount * state.poolSize).toFixed(2)} ETH
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Status</span>
              <span className={`font-medium ${
                canDistribute ? 'text-mint-dark' : 'text-muted-foreground'
              }`}>
                {state.roundStatus === 'ready' 
                  ? 'Ready to Distribute' 
                  : state.roundStatus === 'distributed'
                  ? 'Distributed'
                  : 'Waiting for Contributions'}
              </span>
            </div>
          </div>

          <Button
            variant="mint"
            size="lg"
            className="w-full"
            disabled={!canDistribute || isDistributing}
            onClick={handleDistribute}
          >
            {isDistributing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Distributing...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Distribute Pool
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>

          {!canDistribute && state.roundStatus !== 'ready' && (
            <p className="text-xs text-center text-muted-foreground">
              All participants must contribute before distribution
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ActionPanel;
