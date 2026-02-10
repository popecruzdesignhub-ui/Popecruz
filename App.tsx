import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FloatingActions from './components/FloatingActions';
import DepositModal from './components/DepositModal';
import LanguageCurrencyModal from './components/LanguageCurrencyModal';
import MarketsPage from './components/MarketsPage';
import UserProfile from './components/UserProfile';
import TradingBotsPage from './components/TradingBotsPage';
import TradePage from './components/TradePage';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';

function AppContent() {
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [isLanguageModalOpen, setIsLanguageModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'markets' | 'profile' | 'trading-bots' | 'trade'>('home');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-binance-black text-gray-900 dark:text-binance-white transition-colors duration-200">
      <Navbar 
        onDepositClick={() => setIsDepositModalOpen(true)} 
        onLanguageClick={() => setIsLanguageModalOpen(true)}
        onNavigate={setCurrentView}
      />
      
      {currentView === 'home' && (
        <Hero onDepositClick={() => setIsDepositModalOpen(true)} />
      )}

      {currentView === 'markets' && (
        <MarketsPage />
      )}

      {currentView === 'trade' && (
        <TradePage />
      )}

      {currentView === 'profile' && (
        <UserProfile />
      )}

      {currentView === 'trading-bots' && (
        <TradingBotsPage />
      )}

      {currentView !== 'trade' && <Footer />}
      <FloatingActions onSupportClick={() => setIsChatOpen(!isChatOpen)} />
      
      <DepositModal isOpen={isDepositModalOpen} onClose={() => setIsDepositModalOpen(false)} />
      <LanguageCurrencyModal isOpen={isLanguageModalOpen} onClose={() => setIsLanguageModalOpen(false)} />
      <ChatBot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;