import React from 'react';
import { 
  Search, 
  User, 
  Wallet, 
  MessageSquare, 
  Download, 
  Globe, 
  Moon, 
  Sun,
  LayoutGrid, 
  FileText,
  Eye,
  ChevronDown,
  Gift,
  Headphones,
  Crown,
  Users,
  UserPlus,
  Baby,
  Rocket,
  ArrowDownCircle,
  Pickaxe,
  CreditCard,
  Palette,
  Trophy,
  Link,
  GraduationCap,
  Heart,
  ShieldCheck,
  Gem,
  Briefcase,
  Coins,
  TrendingUp,
  HandCoins,
  CircleDot,
  Percent,
  UsersRound,
  ArrowLeftRight,
  Gamepad2,
  Sparkles,
  Bot,
  Copy,
  Plug,
  Zap,
  X,
  DollarSign,
  Star,
  Twitter,
  Facebook,
  Instagram,
  Youtube,
  Send,
  Play,
  Pause,
  StopCircle,
  Plus,
  Settings,
  Filter,
  AlertCircle
} from 'lucide-react';

export const SearchIcon = ({ className }: { className?: string }) => <Search className={className} />;
export const UserIcon = ({ className }: { className?: string }) => <User className={className} />;
export const WalletIcon = ({ className }: { className?: string }) => <Wallet className={className} />;
export const ChatIcon = ({ className }: { className?: string }) => <MessageSquare className={className} />;
export const DownloadIcon = ({ className }: { className?: string }) => <Download className={className} />;
export const GlobeIcon = ({ className }: { className?: string }) => <Globe className={className} />;
export const ThemeIcon = ({ className }: { className?: string }) => <Moon className={className} />;
export const SunIcon = ({ className }: { className?: string }) => <Sun className={className} />;
export const MenuIcon = ({ className }: { className?: string }) => <LayoutGrid className={className} />;
export const FileIcon = ({ className }: { className?: string }) => <FileText className={className} />;
export const EyeIcon = ({ className }: { className?: string }) => <Eye className={className} />;
export const ChevronIcon = ({ className }: { className?: string }) => <ChevronDown className={className} />;
export const GiftIcon = ({ className }: { className?: string }) => <Gift className={className} />;
export const SupportIcon = ({ className }: { className?: string }) => <Headphones className={className} />;
export const SendIcon = ({ className }: { className?: string }) => <Send className={className} />;

// New Icons for More Menu
export const VipIcon = ({ className }: { className?: string }) => <Crown className={className} />;
export const AffiliateIcon = ({ className }: { className?: string }) => <Users className={className} />;
export const ReferralIcon = ({ className }: { className?: string }) => <UserPlus className={className} />;
export const JuniorIcon = ({ className }: { className?: string }) => <Baby className={className} />;
export const LaunchpoolIcon = ({ className }: { className?: string }) => <Rocket className={className} />;
export const MegadropIcon = ({ className }: { className?: string }) => <ArrowDownCircle className={className} />;
export const MiningIcon = ({ className }: { className?: string }) => <Pickaxe className={className} />;
export const PayIcon = ({ className }: { className?: string }) => <CreditCard className={className} />;
export const NftIcon = ({ className }: { className?: string }) => <Palette className={className} />;
export const FanTokenIcon = ({ className }: { className?: string }) => <Trophy className={className} />;
export const ChainIcon = ({ className }: { className?: string }) => <Link className={className} />;
export const AcademyIcon = ({ className }: { className?: string }) => <GraduationCap className={className} />;
export const CharityIcon = ({ className }: { className?: string }) => <Heart className={className} />;
export const TravelRuleIcon = ({ className }: { className?: string }) => <ShieldCheck className={className} />;
export const DiamondIcon = ({ className }: { className?: string }) => <Gem className={className} />;

// New Icons for Earn Menu
export const OverviewIcon = ({ className }: { className?: string }) => <Briefcase className={className} />;
export const SimpleEarnIcon = ({ className }: { className?: string }) => <Coins className={className} />;
export const AdvancedEarnIcon = ({ className }: { className?: string }) => <TrendingUp className={className} />;
export const LoansIcon = ({ className }: { className?: string }) => <HandCoins className={className} />;
export const TrendingUpIcon = ({ className }: { className?: string }) => <TrendingUp className={className} />;

// New Icons for Trade Menu
export const SpotIcon = ({ className }: { className?: string }) => <CircleDot className={className} />;
export const MarginIcon = ({ className }: { className?: string }) => <Percent className={className} />;
export const P2PIcon = ({ className }: { className?: string }) => <UsersRound className={className} />;
export const ConvertIcon = ({ className }: { className?: string }) => <ArrowLeftRight className={className} />;
export const DemoIcon = ({ className }: { className?: string }) => <Gamepad2 className={className} />;
export const DexIcon = ({ className }: { className?: string }) => <Zap className={className} />;
export const AlphaIcon = ({ className }: { className?: string }) => <Sparkles className={className} />;
export const BotIcon = ({ className }: { className?: string }) => <Bot className={className} />;
export const CopyIcon = ({ className }: { className?: string }) => <Copy className={className} />;
export const ApiIcon = ({ className }: { className?: string }) => <Plug className={className} />;

// Bot Actions
export const PlayIcon = ({ className }: { className?: string }) => <Play className={className} />;
export const PauseIcon = ({ className }: { className?: string }) => <Pause className={className} />;
export const StopIcon = ({ className }: { className?: string }) => <StopCircle className={className} />;
export const PlusIcon = ({ className }: { className?: string }) => <Plus className={className} />;
export const SettingsIcon = ({ className }: { className?: string }) => <Settings className={className} />;
export const FilterIcon = ({ className }: { className?: string }) => <Filter className={className} />;
export const AlertIcon = ({ className }: { className?: string }) => <AlertCircle className={className} />;

// Misc
export const XIcon = ({ className }: { className?: string }) => <X className={className} />;
export const DollarIcon = ({ className }: { className?: string }) => <DollarSign className={className} />;
export const StarIcon = ({ className }: { className?: string }) => <Star className={className} />;

// Social
export const DiscordIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.419 0 1.334-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.419 0 1.334-.946 2.419-2.157 2.419z"/>
  </svg>
);
export const TelegramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 11.944 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
);
export const TiktokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.65-1.62-1.12v8.76c-.52 4.03-4.18 6.77-8.25 6.1-3.27-.54-5.91-3.26-6.42-6.54-.74-4.8 2.94-9.15 7.74-9.15 1.09 0 2.16.23 3.16.63v4.07c-.6-.35-1.28-.56-1.98-.56-2.21 0-4 1.79-4 4s1.79 4 4 4c2.19 0 3.97-1.76 4-3.95.01-4.99.01-9.98.01-14.96.22-.04.44-.06.66-.08z"/>
  </svg>
);
export const FacebookIcon = ({ className }: { className?: string }) => <Facebook className={className} />;
export const TwitterIcon = ({ className }: { className?: string }) => <Twitter className={className} />;
export const InstagramIcon = ({ className }: { className?: string }) => <Instagram className={className} />;
export const YoutubeIcon = ({ className }: { className?: string }) => <Youtube className={className} />;