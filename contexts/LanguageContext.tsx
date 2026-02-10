import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'zh-CN' | 'es' | 'fr';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<string, string>> = {
  'en': {
    'nav.buyMindset': 'Buy Mindset',
    'nav.markets': 'Markets',
    'nav.trade': 'Trade',
    'nav.futures': 'Futures',
    'nav.earn': 'Earn',
    'nav.square': 'Square',
    'nav.more': 'More',
    'nav.deposit': 'Deposit',
    'hero.title': 'Invest in Your Mind',
    'hero.subtitle': 'and Start Growing',
    'hero.balance': 'Your Estimated Balance',
    'hero.pnl': "Today's PnL",
    'hero.depositNow': 'Deposit Now',
    'hero.tutorial': 'Read Tutorial',
    'news.title': 'News',
    'news.viewAll': 'View All News',
    'markets.popular': 'Popular',
    'markets.newList': 'New Listing',
    'footer.about': 'About Us',
    'footer.products': 'Products',
    'footer.service': 'Service',
    'footer.support': 'Support',
  },
  'zh-CN': {
    'nav.buyMindset': '购买心态',
    'nav.markets': '行情',
    'nav.trade': '交易',
    'nav.futures': '合约',
    'nav.earn': '理财',
    'nav.square': '广场',
    'nav.more': '更多',
    'nav.deposit': '充值',
    'hero.title': '投资你的思维',
    'hero.subtitle': '开始成长',
    'hero.balance': '预估总资产',
    'hero.pnl': "今日盈亏",
    'hero.depositNow': '立即充值',
    'hero.tutorial': '新手教程',
    'news.title': '快讯',
    'news.viewAll': '查看全部',
    'markets.popular': '热门',
    'markets.newList': '新币榜',
    'footer.about': '关于我们',
    'footer.products': '产品',
    'footer.service': '服务',
    'footer.support': '支持',
  },
  'es': {
    'nav.buyMindset': 'Comprar Mentalidad',
    'nav.markets': 'Mercados',
    'nav.trade': 'Trade',
    'nav.futures': 'Futuros',
    'nav.earn': 'Earn',
    'nav.square': 'Square',
    'nav.more': 'Más',
    'nav.deposit': 'Depositar',
    'hero.title': 'Invierte en tu Mente',
    'hero.subtitle': 'y Empieza a Crecer',
    'hero.balance': 'Balance Estimado',
    'hero.pnl': "PnL de Hoy",
    'hero.depositNow': 'Depositar Ahora',
    'hero.tutorial': 'Ver Tutorial',
    'news.title': 'Noticias',
    'news.viewAll': 'Ver Todo',
    'markets.popular': 'Popular',
    'markets.newList': 'Nuevos',
    'footer.about': 'Sobre Nosotros',
    'footer.products': 'Productos',
    'footer.service': 'Servicio',
    'footer.support': 'Soporte',
  },
  'fr': {
    'nav.buyMindset': 'Acheter Mentalité',
    'nav.markets': 'Marchés',
    'nav.trade': 'Trader',
    'nav.futures': 'Futures',
    'nav.earn': 'Gagner',
    'nav.square': 'Square',
    'nav.more': 'Plus',
    'nav.deposit': 'Dépôt',
    'hero.title': 'Investissez dans votre esprit',
    'hero.subtitle': 'et commencez à grandir',
    'hero.balance': 'Solde estimé',
    'hero.pnl': "PnL d'aujourd'hui",
    'hero.depositNow': 'Déposer',
    'hero.tutorial': 'Tutoriel',
    'news.title': 'Actualités',
    'news.viewAll': 'Voir tout',
    'markets.popular': 'Populaire',
    'markets.newList': 'Nouveau',
    'footer.about': 'À propos',
    'footer.products': 'Produits',
    'footer.service': 'Service',
    'footer.support': 'Support',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children?: ReactNode }) => {
  const [language, setLanguage] = useState<string>('en');

  const t = (key: string): string => {
    // Fallback to English if translation missing or language not found
    const langDict = translations[language] || translations['en'];
    return langDict[key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};