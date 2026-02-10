import React, { useState, useRef, useEffect } from 'react';
import { XIcon, ChevronIcon, PayIcon, P2PIcon, WalletIcon, DollarIcon } from './Icons';

interface DepositModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const currencies = [
  { code: 'USD', name: 'US Dollar' },
  { code: 'EUR', name: 'Euro' },
  { code: 'GBP', name: 'British Pound' },
  { code: 'JPY', name: 'Japanese Yen' },
  { code: 'AUD', name: 'Australian Dollar' },
];

const DepositOption = ({ 
  icon, 
  title, 
  desc 
}: { 
  icon: React.ReactNode; 
  title: string; 
  desc: string; 
}) => (
  <div className="flex items-start gap-4 p-5 border border-binance-gray-hover bg-binance-gray rounded-xl hover:border-binance-yellow/50 hover:bg-binance-gray-hover cursor-pointer transition-all group">
    <div className="text-binance-text-gray group-hover:text-binance-yellow transition-colors mt-1 bg-binance-gray-hover p-2 rounded-lg group-hover:bg-binance-gray">
      {icon}
    </div>
    <div className="flex-1">
      <h4 className="text-white font-semibold text-base mb-1 group-hover:text-binance-yellow transition-colors">{title}</h4>
      <p className="text-binance-text-gray text-sm leading-snug">{desc}</p>
    </div>
  </div>
);

const DepositModal: React.FC<DepositModalProps> = ({ isOpen, onClose }) => {
  const [currency, setCurrency] = useState(currencies[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-binance-gray border border-binance-gray-hover rounded-2xl w-full max-w-[480px] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-binance-gray-hover">
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 bg-binance-gray-hover hover:bg-[#383e47] px-3 py-1.5 rounded-lg border border-transparent hover:border-binance-text-gray/50 transition-all text-white font-medium text-sm"
            >
              <div className="w-5 h-5 bg-binance-yellow rounded-full flex items-center justify-center text-black">
                <DollarIcon className="w-3.5 h-3.5 stroke-[3px]" />
              </div>
              {currency.code}
              <ChevronIcon className={`w-4 h-4 text-binance-text-gray transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Currency Dropdown */}
            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-binance-gray-hover border border-binance-text-gray/20 rounded-lg shadow-xl py-1 z-10 max-h-60 overflow-y-auto">
                {currencies.map((curr) => (
                  <button
                    key={curr.code}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-binance-gray transition-colors flex items-center justify-between ${currency.code === curr.code ? 'text-binance-yellow' : 'text-white'}`}
                    onClick={() => {
                      setCurrency(curr);
                      setIsDropdownOpen(false);
                    }}
                  >
                    <span>{curr.code}</span>
                    <span className="text-binance-text-gray text-xs">{curr.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button 
            onClick={onClose}
            className="text-binance-text-gray hover:text-white transition-colors p-1"
          >
            <XIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto max-h-[80vh]">
          
          <div className="mb-8">
            <h3 className="text-white font-semibold text-base mb-4">I don't have crypto assets</h3>
            <div className="flex flex-col gap-4">
              <DepositOption 
                icon={<PayIcon className="w-6 h-6" />}
                title={`Buy with ${currency.code}`}
                desc="Buy crypto easily via bank transfer, card, and more."
              />
              <DepositOption 
                icon={<P2PIcon className="w-6 h-6" />}
                title="P2P Trading"
                desc="Buy directly from users. Competitive pricing. Local payments."
              />
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-4">I have crypto assets</h3>
            <div className="flex flex-col gap-4">
              <DepositOption 
                icon={<WalletIcon className="w-6 h-6" />}
                title="Deposit Crypto"
                desc="Send crypto to your Binance Account"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DepositModal;