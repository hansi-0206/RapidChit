import React, { createContext, useContext, useState, ReactNode } from 'react';
import { toast } from 'sonner';

interface Participant {
  address: string;
  hasContributed: boolean;
  joinedAt: number;
}

interface RoscaState {
  isConnected: boolean;
  walletAddress: string | null;
  poolSize: number;
  contributionAmount: number;
  currentRound: number;
  totalRounds: number;
  participants: Participant[];
  currentRecipient: string | null;
  roundStatus: 'waiting' | 'ready' | 'distributed';
  isAdmin: boolean;
}

interface Web3ContextType {
  state: RoscaState;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  registerParticipant: () => Promise<void>;
  contribute: () => Promise<void>;
  distributePool: () => Promise<void>;
}

const initialState: RoscaState = {
  isConnected: false,
  walletAddress: null,
  poolSize: 5,
  contributionAmount: 0.1,
  currentRound: 1,
  totalRounds: 5,
  participants: [],
  currentRecipient: null,
  roundStatus: 'waiting',
  isAdmin: false,
};

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

// Generate mock addresses
const generateMockAddress = () => {
  const chars = '0123456789abcdef';
  let addr = '0x';
  for (let i = 0; i < 40; i++) {
    addr += chars[Math.floor(Math.random() * chars.length)];
  }
  return addr;
};

export const Web3Provider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<RoscaState>(initialState);

  const connectWallet = async () => {
    // Simulate wallet connection
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockAddress = generateMockAddress();
    const mockParticipants: Participant[] = [
      { address: mockAddress, hasContributed: true, joinedAt: Date.now() - 86400000 },
      { address: generateMockAddress(), hasContributed: true, joinedAt: Date.now() - 72000000 },
      { address: generateMockAddress(), hasContributed: false, joinedAt: Date.now() - 36000000 },
    ];

    setState(prev => ({
      ...prev,
      isConnected: true,
      walletAddress: mockAddress,
      participants: mockParticipants,
      currentRecipient: mockParticipants[0].address,
      isAdmin: true,
      roundStatus: 'waiting',
    }));

    toast.success('Wallet Connected', {
      description: `Connected: ${mockAddress.slice(0, 6)}...${mockAddress.slice(-4)}`,
    });
  };

  const disconnectWallet = () => {
    setState(initialState);
    toast.info('Wallet Disconnected');
  };

  const registerParticipant = async () => {
    if (state.participants.length >= 5) {
      toast.error('Pool is full');
      return;
    }

    toast.loading('Processing registration...', { id: 'register' });
    await new Promise(resolve => setTimeout(resolve, 2000));

    const newParticipant: Participant = {
      address: generateMockAddress(),
      hasContributed: true,
      joinedAt: Date.now(),
    };

    setState(prev => ({
      ...prev,
      participants: [...prev.participants, newParticipant],
    }));

    toast.success('Registration successful!', { id: 'register' });
  };

  const contribute = async () => {
    toast.loading('Processing contribution...', { id: 'contribute' });
    await new Promise(resolve => setTimeout(resolve, 2000));

    setState(prev => {
      const updatedParticipants = prev.participants.map(p =>
        p.address === prev.walletAddress ? { ...p, hasContributed: true } : p
      );
      
      const allContributed = updatedParticipants.every(p => p.hasContributed);
      
      return {
        ...prev,
        participants: updatedParticipants,
        roundStatus: allContributed && updatedParticipants.length === 5 ? 'ready' : 'waiting',
      };
    });

    toast.success('Contribution successful!', { 
      id: 'contribute',
      description: `You contributed ${state.contributionAmount} ETH`,
    });
  };

  const distributePool = async () => {
    if (state.roundStatus !== 'ready') {
      toast.error('Round not ready for distribution');
      return;
    }

    toast.loading('Distributing pool...', { id: 'distribute' });
    await new Promise(resolve => setTimeout(resolve, 2500));

    const totalPool = state.contributionAmount * state.poolSize;

    setState(prev => {
      const nextRound = prev.currentRound + 1;
      const isComplete = nextRound > prev.totalRounds;
      
      return {
        ...prev,
        currentRound: isComplete ? prev.currentRound : nextRound,
        roundStatus: isComplete ? 'distributed' : 'waiting',
        currentRecipient: isComplete ? null : prev.participants[nextRound - 1]?.address || null,
        participants: prev.participants.map(p => ({ ...p, hasContributed: false })),
      };
    });

    toast.success('Pool distributed!', { 
      id: 'distribute',
      description: `${totalPool} ETH sent to recipient`,
    });
  };

  return (
    <Web3Context.Provider
      value={{
        state,
        connectWallet,
        disconnectWallet,
        registerParticipant,
        contribute,
        distributePool,
      }}
    >
      {children}
    </Web3Context.Provider>
  );
};

export const useWeb3 = () => {
  const context = useContext(Web3Context);
  if (!context) {
    throw new Error('useWeb3 must be used within a Web3Provider');
  }
  return context;
};
