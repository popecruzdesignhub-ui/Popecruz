import React, { useState, useRef, useEffect } from 'react';
import { 
  SearchIcon, UserIcon, WalletIcon, ChatIcon, DownloadIcon, GlobeIcon, ThemeIcon, SunIcon,
  ChevronIcon, VipIcon, AffiliateIcon, ReferralIcon, JuniorIcon, LaunchpoolIcon, 
  MegadropIcon, MiningIcon, PayIcon, NftIcon, FanTokenIcon, ChainIcon, AcademyIcon, 
  CharityIcon, TravelRuleIcon, OverviewIcon, SimpleEarnIcon, AdvancedEarnIcon, LoansIcon,
  SpotIcon, MarginIcon, P2PIcon, ConvertIcon, DemoIcon, DexIcon, AlphaIcon, BotIcon, CopyIcon, ApiIcon
} from './Icons';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

interface NavbarProps {
  onDepositClick?: () => void;
  onLanguageClick?: () => void;
  onNavigate?: (view: 'home' | 'markets' | 'profile' | 'trading-bots' | 'trade') => void;
}

const NavItem = ({ 
  label, 
  active = false, 
  onClick, 
  hasDropdown = false,
  isOpen = false 
}: { 
  label: string; 
  active?: boolean; 
  onClick?: () => void;
  hasDropdown?: boolean;
  isOpen?: boolean;
}) => (
  <div 
    onClick={onClick}
    className={`px-3 py-2 cursor-pointer text-sm font-medium transition-colors flex items-center gap-1 relative z-50
      ${active || isOpen ? 'text-binance-yellow' : 'text-gray-600 dark:text-binance-text-gray hover:text-black dark:hover:text-white'}`}
  >
    {label}
    {hasDropdown && (
      <ChevronIcon 
        className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
      />
    )}
  </div>
);

const IconButton = ({ children, onClick }: { children?: React.ReactNode; onClick?: () => void }) => (
  <button onClick={onClick} className="p-2 text-gray-600 dark:text-binance-text-gray hover:text-black dark:hover:text-white transition-colors">
    {children}
  </button>
);

interface MoreMenuItemProps {
  icon: React.ReactNode;
  title: React.ReactNode;
  desc: string;
  badge?: React.ReactNode;
  onClick?: () => void;
}

const MoreMenuItem: React.FC<MoreMenuItemProps> = ({ 
  icon, 
  title, 
  desc,
  badge,
  onClick
}) => (
  <div onClick={onClick} className="flex items-start gap-4 p-3 hover:bg-gray-100 dark:hover:bg-binance-gray-hover rounded-lg cursor-pointer group transition-colors">
    <div className="text-gray-500 dark:text-binance-text-gray group-hover:text-binance-yellow transition-colors mt-1">
      {icon}
    </div>
    <div className="flex flex-col">
      <div className="flex items-center gap-2">
        <span className="text-gray-900 dark:text-white text-sm font-medium group-hover:text-binance-yellow transition-colors flex items-center gap-2">
          {title}
        </span>
        {badge}
      </div>
      <span className="text-gray-500 dark:text-binance-text-gray text-xs leading-tight mt-1">
        {desc}
      </span>
    </div>
  </div>
);

const Navbar: React.FC<NavbarProps> = ({ onDepositClick, onLanguageClick, onNavigate }) => {
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isEarnOpen, setIsEarnOpen] = useState(false);
  const [isTradeOpen, setIsTradeOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLDivElement>(null);
  
  const earnDropdownRef = useRef<HTMLDivElement>(null);
  const earnButtonRef = useRef<HTMLDivElement>(null);

  const tradeDropdownRef = useRef<HTMLDivElement>(null);
  const tradeButtonRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // More Dropdown logic
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target as Node) &&
        moreButtonRef.current && 
        !moreButtonRef.current.contains(event.target as Node)
      ) {
        setIsMoreOpen(false);
      }

      // Earn Dropdown logic
      if (
        earnDropdownRef.current && 
        !earnDropdownRef.current.contains(event.target as Node) &&
        earnButtonRef.current && 
        !earnButtonRef.current.contains(event.target as Node)
      ) {
        setIsEarnOpen(false);
      }

      // Trade Dropdown logic
      if (
        tradeDropdownRef.current && 
        !tradeDropdownRef.current.contains(event.target as Node) &&
        tradeButtonRef.current && 
        !tradeButtonRef.current.contains(event.target as Node)
      ) {
        setIsTradeOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const menuItemsLeft = [
    { icon: <VipIcon className="w-5 h-5" />, title: "VIP & Institutional", desc: "Your trusted digital asset platform for VIPs and institutions" },
    { icon: <AffiliateIcon className="w-5 h-5" />, title: "Affiliate", desc: "Earn up to 50% commission per trade from referrals" },
    { icon: <ReferralIcon className="w-5 h-5" />, title: "Referral", desc: "Invite friends to earn either a commission rebate or a one-time reward" },
    { icon: <JuniorIcon className="w-5 h-5" />, title: "Binance Junior", desc: "A parent-supervised crypto account for kids and teens" },
    { icon: <LaunchpoolIcon className="w-5 h-5" />, title: "Launchpool", desc: "Discover and gain access to new token launches" },
    { icon: <MegadropIcon className="w-5 h-5" />, title: "Megadrop", desc: "Lock your BNB and complete Web3 quests for boosted airdrop rewards" },
    { icon: <MiningIcon className="w-5 h-5" />, title: "Mining Pool", desc: "Mine more rewards by connecting to the pool" },
  ];

  const menuItemsRight = [
    { icon: <PayIcon className="w-5 h-5" />, title: "Pay", desc: "Send, receive and spend crypto" },
    { icon: <NftIcon className="w-5 h-5" />, title: "NFT", desc: "Explore NFTs from creators worldwide" },
    { icon: <FanTokenIcon className="w-5 h-5" />, title: "Fan Token", desc: "Discover an all-new fandom and unlock unlimited fan experiences" },
    { icon: <WalletIcon className="w-5 h-5" />, title: "Binance Wallet", desc: "Access and Navigate Web3 Effortlessly" },
    { icon: <ChainIcon className="w-5 h-5" />, title: "BNB Chain", desc: "The most popular blockchain to build your own dApp" },
    { icon: <AcademyIcon className="w-5 h-5" />, title: "Binance Academy", desc: "Free crypto & blockchain education" },
    { icon: <CharityIcon className="w-5 h-5" />, title: "Charity", desc: "Blockchain empowers charity to be more transparent, efficient, and traceable" },
    { icon: <TravelRuleIcon className="w-5 h-5" />, title: "Travel Rule", desc: "Enhance transparency and combat financial crimes" },
  ];

  const earnMenuItems = [
    { icon: <OverviewIcon className="w-5 h-5" />, title: "Overview", desc: "One-stop portal for all Earn products" },
    { icon: <SimpleEarnIcon className="w-5 h-5" />, title: "Simple Earn", desc: "Earn passive income on 300+ crypto assets with flexible and locked terms" },
    { icon: <AdvancedEarnIcon className="w-5 h-5" />, title: "Advanced Earn", desc: "Maximize your returns with our advanced yield investment products" },
    { icon: <LoansIcon className="w-5 h-5" />, title: "Loans", desc: "Access quick and easy loans with competitive rates" },
  ];

  const tradeBasicItems = [
    { icon: <SpotIcon className="w-5 h-5" />, title: "Spot", desc: "Buy and sell on the Spot market with advanced tools", onClick: () => { setIsTradeOpen(false); onNavigate?.('trade'); } },
    { icon: <MarginIcon className="w-5 h-5" />, title: "Margin", desc: "Increase your profits with leverage" },
    { icon: <P2PIcon className="w-5 h-5" />, title: "P2P", desc: "Buy & sell cryptocurrencies using bank transfer and 800+ options" },
    { icon: <ConvertIcon className="w-5 h-5" />, title: "Convert & Block Trade", desc: "The easiest way to trade at all sizes" },
    { icon: <DemoIcon className="w-5 h-5" />, title: "Demo Trading", desc: "Use virtual funds to experience real trading scenarios with zero risk." },
  ];

  const tradeAdvancedItems = [
    { 
      icon: <DexIcon className="w-5 h-5" />, 
      title: "DEX", 
      badge: <span className="bg-binance-yellow text-black text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">Beta</span>,
      desc: "On-chain trading with Binance Wallet" 
    },
    { icon: <AlphaIcon className="w-5 h-5" />, title: "Alpha", desc: "Quick access to Web3 via Alpha Trading" },
    { icon: <BotIcon className="w-5 h-5" />, title: "Trading Bots", desc: "Trade smarter with our various automated strategies – easy, fast and reliable", onClick: () => { setIsTradeOpen(false); onNavigate?.('trading-bots'); } },
    { icon: <CopyIcon className="w-5 h-5" />, title: "Copy Trading", desc: "Follow the most popular traders" },
    { icon: <ApiIcon className="w-5 h-5" />, title: "APIs", desc: "Unlimited opportunities with one key" },
  ];

  return (
    <nav className="flex items-center justify-between px-6 h-16 bg-white dark:bg-binance-black border-b border-gray-200 dark:border-binance-gray sticky top-0 z-50 transition-colors">
      <div className="flex items-center gap-6">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate?.('home')}
        >
          <div className="w-8 h-8 bg-binance-yellow rounded-full flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-black font-bold">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">Psychology<span className="text-binance-yellow">Trade</span></span>
        </div>

        {/* Links */}
        <div className="hidden lg:flex items-center gap-1 relative">
          <NavItem label={t('nav.buyMindset')} />
          <NavItem 
            label={t('nav.markets')} 
            onClick={() => onNavigate?.('markets')}
          />
          
          {/* Trade Menu */}
          <div ref={tradeButtonRef}>
            <NavItem 
              label={t('nav.trade')} 
              hasDropdown 
              isOpen={isTradeOpen} 
              onClick={() => setIsTradeOpen(!isTradeOpen)} 
            />
            {isTradeOpen && (
              <div 
                ref={tradeDropdownRef}
                className="absolute top-full left-0 mt-2 w-[700px] bg-white dark:bg-binance-gray shadow-2xl rounded-xl border border-gray-200 dark:border-binance-gray-hover p-6 grid grid-cols-2 gap-x-8 z-50 animate-in fade-in zoom-in-95 duration-100"
              >
                {/* Basic Column */}
                <div className="flex flex-col gap-1">
                  <h3 className="text-gray-500 dark:text-binance-text-gray text-sm font-medium px-3 mb-2">Basic</h3>
                  {tradeBasicItems.map((item, idx) => (
                    <MoreMenuItem 
                      key={`trade-basic-${idx}`} 
                      icon={item.icon}
                      title={item.title}
                      desc={item.desc}
                      onClick={item.onClick}
                    />
                  ))}
                </div>

                {/* Advanced Column */}
                <div className="flex flex-col gap-1">
                  <h3 className="text-gray-500 dark:text-binance-text-gray text-sm font-medium px-3 mb-2">Advanced</h3>
                  {tradeAdvancedItems.map((item, idx) => (
                    <MoreMenuItem 
                      key={`trade-adv-${idx}`} 
                      icon={item.icon}
                      title={item.title}
                      desc={item.desc}
                      badge={item.badge}
                      onClick={item.onClick}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavItem label={t('nav.futures')} />
          
          {/* Earn Menu */}
          <div ref={earnButtonRef} className="relative">
            <NavItem 
              label={t('nav.earn')} 
              hasDropdown 
              isOpen={isEarnOpen} 
              onClick={() => setIsEarnOpen(!isEarnOpen)} 
            />
            {isEarnOpen && (
              <div 
                ref={earnDropdownRef}
                className="absolute top-full left-0 mt-2 w-[380px] bg-white dark:bg-binance-gray shadow-2xl rounded-xl border border-gray-200 dark:border-binance-gray-hover p-2 z-50 animate-in fade-in zoom-in-95 duration-100"
              >
                <div className="flex flex-col gap-1">
                  {earnMenuItems.map((item, idx) => (
                    <MoreMenuItem 
                      key={`earn-${idx}`} 
                      icon={item.icon}
                      title={item.title}
                      desc={item.desc}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavItem label={t('nav.square')} />
          
          {/* More Menu */}
          <div ref={moreButtonRef}>
            <NavItem 
              label={t('nav.more')} 
              hasDropdown 
              isOpen={isMoreOpen} 
              onClick={() => setIsMoreOpen(!isMoreOpen)} 
            />
          </div>

          {/* Mega Menu Dropdown */}
          {isMoreOpen && (
            <div 
              ref={dropdownRef}
              className="absolute top-full left-0 mt-2 w-[800px] bg-white dark:bg-binance-gray shadow-2xl rounded-xl border border-gray-200 dark:border-binance-gray-hover p-6 grid grid-cols-2 gap-x-8 z-50 animate-in fade-in zoom-in-95 duration-100"
              style={{ transform: 'translateX(-20%)' }} // Adjust alignment slightly
            >
              {/* Left Column */}
              <div className="flex flex-col gap-1">
                {menuItemsLeft.map((item, idx) => (
                  <MoreMenuItem 
                    key={`left-${idx}`} 
                    icon={item.icon}
                    title={item.title}
                    desc={item.desc}
                  />
                ))}
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-1">
                {menuItemsRight.map((item, idx) => (
                  <MoreMenuItem 
                    key={`right-${idx}`} 
                    icon={item.icon}
                    title={item.title}
                    desc={item.desc}
                  />
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      <div className="flex items-center gap-2">
        <IconButton><SearchIcon className="w-5 h-5" /></IconButton>
        
        <button 
          onClick={onDepositClick}
          className="hidden md:block bg-binance-yellow hover:bg-binance-yellow-hover text-black px-4 py-1.5 rounded-md text-sm font-medium transition-colors mx-2"
        >
          {t('nav.deposit')}
        </button>

        <IconButton onClick={() => onNavigate?.('profile')}><UserIcon className="w-5 h-5" /></IconButton>
        <IconButton><WalletIcon className="w-5 h-5" /></IconButton>
        <IconButton><ChatIcon className="w-5 h-5" /></IconButton>
        <IconButton><DownloadIcon className="w-5 h-5" /></IconButton>
        <div className="w-[1px] h-4 bg-gray-300 dark:bg-gray-700 mx-1 hidden md:block"></div>
        <IconButton onClick={onLanguageClick}><GlobeIcon className="w-5 h-5" /></IconButton>
        <IconButton onClick={toggleTheme}>
          {theme === 'dark' ? <ThemeIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
        </IconButton>
      </div>
    </nav>
  );
};

export default Navbar;