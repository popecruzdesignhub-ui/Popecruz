import React from 'react';
import { 
  GlobeIcon, 
  ThemeIcon,
  DiscordIcon,
  TelegramIcon,
  TiktokIcon,
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  YoutubeIcon
} from './Icons';
import { useLanguage } from '../contexts/LanguageContext';

const FooterSection = ({ title, links }: { title: string; links: string[] }) => (
  <div className="flex flex-col gap-3">
    <h3 className="text-white font-semibold mb-2">{title}</h3>
    {links.map((link) => (
      <a key={link} href="#" className="text-binance-text-gray hover:text-binance-yellow text-sm transition-colors">
        {link}
      </a>
    ))}
  </div>
);

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#181a20] border-t border-binance-gray pt-16 pb-8 px-6 mt-12">
      {/* Top Links Section */}
      <div className="container mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
        <FooterSection 
          title={t('footer.about')}
          links={["About", "Careers", "Announcements", "News", "Press", "Legal", "Terms", "Privacy", "Building Trust", "Blog", "Community", "Risk Warning", "Notices"]} 
        />
        <FooterSection 
          title={t('footer.products')}
          links={["Exchange", "Buy Crypto", "Pay", "Crypto Payments", "Psychology Junior", "Academy", "Gift Card", "Launchpool", "Auto-Invest", "ETH Staking", "NFT", "BABT", "Research", "Charity"]} 
        />
        <FooterSection 
          title="Business" 
          links={["P2P Merchant Application", "P2Pro Merchant Application", "Listing Application", "Institutional & VIP Services", "Labs", "Psychology Connect"]} 
        />
        <FooterSection 
          title="Learn" 
          links={["Learn & Earn", "Browse Crypto Prices", "Bitcoin Price", "Ethereum Price", "Browse Crypto Price Predictions", "Bitcoin Price Prediction", "Ethereum Price Prediction", "Ethereum Upgrade (Pectra)", "Buy Bitcoin", "Buy BNB", "Buy XRP", "Buy Dogecoin", "Buy Ethereum", "Buy Tradable Altcoins"]} 
        />
        <FooterSection 
          title={t('footer.service')} 
          links={["Affiliate", "Referral", "BNB", "OTC & Execution Services", "Historical Market Data", "Trading Insight", "Proof of Reserves"]} 
        />
        <FooterSection 
          title={t('footer.support')}
          links={["24/7 Chat Support", "Support Center", "Product Feedback & Suggestions", "Fees", "APIs", "Psychology Verify", "Trading Parameters", "Psychology Airdrop Portal", "Law Enforcement Requests", "How to Raise a Complaint"]} 
        />
      </div>

      {/* Community & Settings */}
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between border-t border-binance-gray pt-8 mb-8 gap-6">
        <div className="flex flex-col gap-4">
           <h3 className="text-white font-semibold text-center md:text-left">Community</h3>
           <div className="flex items-center gap-4 text-binance-text-gray">
              <DiscordIcon className="w-5 h-5 hover:text-white cursor-pointer" />
              <TelegramIcon className="w-5 h-5 hover:text-white cursor-pointer" />
              <TiktokIcon className="w-5 h-5 hover:text-white cursor-pointer" />
              <FacebookIcon className="w-5 h-5 hover:text-white cursor-pointer" />
              <TwitterIcon className="w-5 h-5 hover:text-white cursor-pointer" />
              <InstagramIcon className="w-5 h-5 hover:text-white cursor-pointer" />
              <YoutubeIcon className="w-5 h-5 hover:text-white cursor-pointer" />
           </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 bg-binance-gray-hover px-4 py-2 rounded-lg text-binance-text-gray hover:text-white transition-colors border border-transparent hover:border-binance-text-gray">
            <GlobeIcon className="w-4 h-4" />
            <span className="text-sm">English</span>
          </button>
          <button className="flex items-center gap-2 bg-binance-gray-hover px-4 py-2 rounded-lg text-binance-text-gray hover:text-white transition-colors border border-transparent hover:border-binance-text-gray">
            <span className="text-sm">USD-$</span>
          </button>
          <button className="flex items-center gap-2 bg-binance-gray-hover px-3 py-2 rounded-lg text-binance-text-gray hover:text-white transition-colors border border-transparent hover:border-binance-text-gray">
            <ThemeIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Legal Text */}
      <div className="container mx-auto text-center md:text-left border-t border-binance-gray pt-8">
        <p className="text-binance-text-gray text-xs leading-relaxed mb-4">
          Psychology Trade ADGM entities are regulated by the Financial Services Regulatory Authority (FSRA) of the Abu Dhabi Global Markets (ADGM) as follows: (1) Nest Exchange Limited is recognised as a Recognised Investment Exchange (Derivatives), with a stipulation to Operate a Multi-Lateral Trading Facility; (2) Nest Clearing and Custody Limited is recognised as a, with a stipulation to Provide Custody and operating a Central Securities Depository; (3) Nest Trading Limited is authorised to carry out the following Regulated Activities: (i) Dealing in Investments as Principal; (ii) Dealing in Investments as Agent; (iii) Arranging Deals in Investments; (iv) Managing Assets; (v) Providing Money Services; and (vi) Arranging Custody.
        </p>
        <p className="text-binance-text-gray text-xs leading-relaxed mb-8">
          Risk Warning: Virtual asset prices can be volatile. The value of your investment may go down or up and you may not get back the amount invested. You are solely responsible for your investment decisions and Psychology Trade is not liable for any trading losses you may incur.
        </p>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-binance-text-gray text-xs">Psychology Trade © 2026</span>
          <a href="#" className="text-binance-text-gray hover:text-white text-xs">Cookie Preferences</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;