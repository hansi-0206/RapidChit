import React from 'react';
import { useWeb3 } from '@/contexts/Web3Context';
import PoolStats from './PoolStats';
import RoundStatus from './RoundStatus';
import ParticipantList from './ParticipantList';
import ActionPanel from './ActionPanel';

const Dashboard: React.FC = () => {
  const { state } = useWeb3();

  return (
    <section id="dashboard" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Pool Dashboard
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Track contributions, manage rounds, and participate in the ROSCA pool
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8">
          <PoolStats />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Round Status & Participants */}
          <div className="lg:col-span-2 space-y-8">
            <RoundStatus />
            <ParticipantList />
          </div>

          {/* Right Column - Actions */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <ActionPanel />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
