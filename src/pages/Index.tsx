import React from 'react';
import { Web3Provider } from '@/contexts/Web3Context';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Dashboard from '@/components/Dashboard';
import HowItWorks from '@/components/HowItWorks';
import Footer from '@/components/Footer';

const Index: React.FC = () => {
  return (
    <Web3Provider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Dashboard />
          <HowItWorks />
        </main>
        <Footer />
      </div>
    </Web3Provider>
  );
};

export default Index;
