import React from 'react';
import { UserPlus, Check, Clock, Crown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useWeb3 } from '@/contexts/Web3Context';

const ParticipantList: React.FC = () => {
  const { state, registerParticipant } = useWeb3();

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const isRegistrationOpen = state.participants.length < state.poolSize;

  return (
    <Card className="animate-fade-up" style={{ animationDelay: '0.3s' }}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <UserPlus className="w-5 h-5 text-primary" />
          Participants ({state.participants.length}/{state.poolSize})
        </CardTitle>
        {isRegistrationOpen && state.isConnected && (
          <Button 
            variant="mint" 
            size="sm" 
            onClick={registerParticipant}
          >
            Register New
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {state.participants.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
              <UserPlus className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No participants yet</p>
            <p className="text-sm text-muted-foreground/70">Connect wallet to register</p>
          </div>
        ) : (
          <div className="space-y-3">
            {state.participants.map((participant, index) => {
              const isCurrentRecipient = participant.address === state.currentRecipient;
              const isCurrentUser = participant.address === state.walletAddress;
              
              return (
                <div
                  key={participant.address}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-200 ${
                    isCurrentRecipient
                      ? 'bg-primary/5 border-primary/30'
                      : 'bg-secondary/30 border-border/50 hover:bg-secondary/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isCurrentRecipient ? 'gradient-button' : 'bg-secondary'
                    }`}>
                      {isCurrentRecipient ? (
                        <Crown className="w-5 h-5 text-primary-foreground" />
                      ) : (
                        <span className={`font-bold ${isCurrentRecipient ? 'text-primary-foreground' : 'text-muted-foreground'}`}>
                          {index + 1}
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-mono text-sm font-medium text-foreground">
                          {formatAddress(participant.address)}
                        </p>
                        {isCurrentUser && (
                          <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary">
                            You
                          </span>
                        )}
                        {isCurrentRecipient && (
                          <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-mint/30 text-mint-dark">
                            Recipient
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Round {index + 1} recipient
                      </p>
                    </div>
                  </div>
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${
                    participant.hasContributed
                      ? 'bg-mint/20 text-mint-dark'
                      : 'bg-secondary text-muted-foreground'
                  }`}>
                    {participant.hasContributed ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span className="text-xs font-medium">Contributed</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-4 h-4" />
                        <span className="text-xs font-medium">Pending</span>
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Empty slots */}
            {Array.from({ length: state.poolSize - state.participants.length }).map((_, index) => (
              <div
                key={`empty-${index}`}
                className="flex items-center justify-center p-4 rounded-xl border-2 border-dashed border-border/50 text-muted-foreground"
              >
                <span className="text-sm">Slot {state.participants.length + index + 1} - Open</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ParticipantList;
