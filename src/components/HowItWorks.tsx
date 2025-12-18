import React from 'react';
import { ArrowRight, FileCode, Shield, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: 1,
      title: 'Connect Wallet',
      description: 'Connect your Ethereum wallet to access the ROSCA pool',
      icon: '🔗',
    },
    {
      step: 2,
      title: 'Register & Contribute',
      description: 'Join the pool by contributing the fixed ETH amount',
      icon: '💰',
    },
    {
      step: 3,
      title: 'Wait for Round',
      description: 'All 5 participants must contribute each round',
      icon: '⏳',
    },
    {
      step: 4,
      title: 'Receive Payout',
      description: 'When it\'s your turn, receive the pooled amount',
      icon: '🎉',
    },
  ];

  const features = [
    {
      icon: FileCode,
      title: 'Smart Contract',
      description: 'Built on Solidity 0.8.x with Hardhat framework',
    },
    {
      icon: Shield,
      title: 'Security First',
      description: 'Analyzed with Slither for vulnerability detection',
    },
    {
      icon: Zap,
      title: 'Gas Optimized',
      description: 'Efficient contract design for minimal transaction costs',
    },
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A simple 4-step process to participate in the decentralized chit fund
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, index) => (
            <div
              key={step.step}
              className="relative animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Card className="h-full hover:shadow-glow transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <div className="w-8 h-8 mx-auto mb-3 rounded-full gradient-button flex items-center justify-center">
                    <span className="text-sm font-bold text-primary-foreground">{step.step}</span>
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-6 h-6 text-muted-foreground/30" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="grid sm:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="animate-fade-up hover:shadow-glow transition-all duration-300"
              style={{ animationDelay: `${0.4 + index * 0.1}s` }}
            >
              <CardContent className="p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
