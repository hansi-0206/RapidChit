import React from 'react';
import { ArrowRight, Shield, Users, Repeat, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWeb3 } from '@/contexts/Web3Context';

const Hero: React.FC = () => {
  const { state, connectWallet } = useWeb3();

  const features = [
    { icon: Shield, label: 'Trustless Execution' },
    { icon: Users, label: 'Transparent Tracking' },
    { icon: Repeat, label: 'Auto Rotation' },
    { icon: Globe, label: 'Permissionless' },
  ];

  return (
    <section className="relative min-h-screen gradient-hero overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-peach/20 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 border border-border/50 mb-8 animate-fade-up">
            <div className="w-2 h-2 rounded-full bg-mint-dark animate-pulse" />
            <span className="text-sm font-medium text-muted-foreground">
              Decentralized ROSCA on Ethereum
            </span>
          </div>

          {/* Title */}
          <h1 
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-up"
            style={{ animationDelay: '0.1s' }}
          >
            Traditional Savings,{' '}
            <span className="text-primary">Modern Trust</span>
          </h1>

          {/* Description */}
          <p 
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up"
            style={{ animationDelay: '0.2s' }}
          >
            RapidChit digitizes traditional chit fund systems using blockchain technology. 
            5 participants, equal contributions, rotating payouts — all enforced by smart contracts.
          </p>

          {/* CTA */}
          <div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up"
            style={{ animationDelay: '0.3s' }}
          >
            {!state.isConnected ? (
              <Button variant="wallet" size="xl" onClick={connectWallet}>
                Connect Wallet to Start
                <ArrowRight className="w-5 h-5" />
              </Button>
            ) : (
              <Button variant="mint" size="xl" asChild>
                <a href="#dashboard">
                  Go to Dashboard
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
            )}
            <Button variant="outline" size="lg">
              Learn How It Works
            </Button>
          </div>

          {/* Features */}
          <div 
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-up"
            style={{ animationDelay: '0.4s' }}
          >
            {features.map((feature, index) => (
              <div
                key={feature.label}
                className="glass rounded-2xl p-4 sm:p-6 text-center hover:shadow-glow transition-all duration-300"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">{feature.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 rounded-full bg-muted-foreground/50 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
