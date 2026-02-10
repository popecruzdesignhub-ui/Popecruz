import React from 'react';
import { GiftIcon, SupportIcon, ChevronIcon } from './Icons';

interface FloatingActionsProps {
  onSupportClick?: () => void;
}

const FloatingActions: React.FC<FloatingActionsProps> = ({ onSupportClick }) => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 items-end z-50">
      <div className="bg-binance-yellow hover:bg-binance-yellow-hover text-black px-4 py-3 rounded-full shadow-lg cursor-pointer transition-transform hover:scale-105 flex items-center gap-3 font-semibold text-sm max-w-[240px]">
        <div className="bg-white/20 p-1.5 rounded-full">
            <GiftIcon className="w-5 h-5 text-black" />
        </div>
        <div className="flex flex-col items-start leading-tight">
             <span>Unlock Rewards</span>
             <span className="text-[10px] opacity-80 font-normal">Invite Friends</span>
        </div>
        <ChevronIcon className="w-4 h-4 -rotate-90 ml-1" />
      </div>

      <div 
        onClick={onSupportClick}
        className="bg-binance-yellow hover:bg-binance-yellow-hover text-black p-3 rounded-full shadow-lg cursor-pointer transition-transform hover:scale-110"
      >
        <SupportIcon className="w-6 h-6" />
      </div>
    </div>
  );
};

export default FloatingActions;