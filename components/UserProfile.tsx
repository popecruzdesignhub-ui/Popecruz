import React, { useState } from 'react';
import { 
  UserIcon, 
  VipIcon, 
  TravelRuleIcon, 
  StarIcon, 
  BotIcon, 
  ThemeIcon,
  PayIcon
} from './Icons';

const UserProfile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    nickname: 'MindfulTrader_88',
    email: 'trader@psychology.trade',
    bio: 'Mastering the charts and my amygdala.',
    riskTolerance: 'Moderate',
    tradingStyle: 'Swing Trader',
    notifications: true,
    marketingEmails: false
  });

  const handleChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Simulation of API save
    console.log("Profile Saved:", formData);
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 min-h-screen animate-in fade-in duration-300">
      <h1 className="text-3xl font-bold text-white mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Identity Card */}
        <div className="space-y-6">
          <div className="bg-[#1e2329] rounded-[24px] p-6 border border-[#2b3139]">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-binance-yellow rounded-full flex items-center justify-center text-black mb-4 relative">
                <UserIcon className="w-12 h-12" />
                <div className="absolute bottom-0 right-0 bg-[#1e2329] p-1 rounded-full">
                  <div className="bg-[#0ECB81] w-4 h-4 rounded-full border-2 border-[#1e2329]"></div>
                </div>
              </div>
              <h2 className="text-xl font-bold text-white mb-1">{formData.nickname}</h2>
              <div className="flex items-center gap-2 text-[#848e9c] text-sm mb-4">
                <span>UID: 28471029</span>
                <span className="bg-[#2b3139] px-1.5 py-0.5 rounded text-xs text-white cursor-pointer hover:text-binance-yellow">Copy</span>
              </div>
              
              <div className="flex items-center gap-2 bg-[#2b3139]/50 px-4 py-2 rounded-full border border-[#2b3139]">
                 <VipIcon className="w-4 h-4 text-binance-yellow" />
                 <span className="text-sm font-medium text-binance-yellow">VIP 0</span>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-[#2b3139]">
               <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                     <TravelRuleIcon className="w-5 h-5 text-[#0ECB81]" />
                     <span className="text-[#EAECEF] text-sm">Identity Verification</span>
                  </div>
                  <span className="text-[#0ECB81] text-xs font-medium bg-[#0ECB81]/10 px-2 py-1 rounded">Verified</span>
               </div>
               <div className="w-full bg-[#2b3139] rounded-full h-1.5 mb-2">
                  <div className="bg-[#0ECB81] h-1.5 rounded-full w-full"></div>
               </div>
               <p className="text-[#848e9c] text-xs">Daily Withdrawal Limit: 100 BTC</p>
            </div>
          </div>

          <div className="bg-[#1e2329] rounded-[24px] p-6 border border-[#2b3139] relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <StarIcon className="w-32 h-32 text-binance-yellow" />
             </div>
             <h3 className="text-white font-bold mb-2">Referral Rewards</h3>
             <p className="text-[#848e9c] text-sm mb-6">Invite friends to earn commission on their emotional trades.</p>
             <div className="flex flex-col gap-2">
                <div className="flex justify-between text-sm">
                   <span className="text-[#848e9c]">Total Earned</span>
                   <span className="text-white">0.00 PSY</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-[#848e9c]">Friends Invited</span>
                   <span className="text-white">0</span>
                </div>
             </div>
          </div>
        </div>

        {/* Right Column: Settings & Preferences */}
        <div className="lg:col-span-2 space-y-6">
           {/* Psychology Profile */}
           <div className="bg-[#1e2329] rounded-[24px] p-8 border border-[#2b3139]">
              <div className="flex items-center justify-between mb-6">
                 <div className="flex items-center gap-3">
                    <BotIcon className="w-6 h-6 text-binance-yellow" />
                    <h2 className="text-xl font-bold text-white">Psychology Profile</h2>
                 </div>
                 {!isEditing && (
                    <button 
                      onClick={() => setIsEditing(true)}
                      className="text-binance-yellow hover:text-[#F0B90B] text-sm font-medium transition-colors"
                    >
                       Edit Profile
                    </button>
                 )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-[#848e9c] text-sm">Nickname</label>
                    {isEditing ? (
                       <input 
                          type="text" 
                          value={formData.nickname}
                          onChange={(e) => handleChange('nickname', e.target.value)}
                          className="w-full bg-[#2b3139] border border-[#474d57] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-binance-yellow transition-colors"
                       />
                    ) : (
                       <div className="text-white text-base font-medium py-2">{formData.nickname}</div>
                    )}
                 </div>

                 <div className="space-y-2">
                    <label className="text-[#848e9c] text-sm">Email Address</label>
                    <div className="text-white text-base font-medium py-2 opacity-70 cursor-not-allowed">{formData.email}</div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-[#848e9c] text-sm">Risk Appetite</label>
                    {isEditing ? (
                       <select 
                          value={formData.riskTolerance}
                          onChange={(e) => handleChange('riskTolerance', e.target.value)}
                          className="w-full bg-[#2b3139] border border-[#474d57] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-binance-yellow transition-colors appearance-none"
                       >
                          <option value="Low">Conservative (Low)</option>
                          <option value="Moderate">Balanced (Moderate)</option>
                          <option value="High">Degen (High)</option>
                       </select>
                    ) : (
                       <div className="flex items-center gap-2 py-2">
                          <span className={`w-2 h-2 rounded-full ${formData.riskTolerance === 'High' ? 'bg-binance-red' : formData.riskTolerance === 'Moderate' ? 'bg-binance-yellow' : 'bg-binance-green'}`}></span>
                          <span className="text-white text-base font-medium">{formData.riskTolerance}</span>
                       </div>
                    )}
                 </div>

                 <div className="space-y-2">
                    <label className="text-[#848e9c] text-sm">Trading Style</label>
                    {isEditing ? (
                       <select 
                          value={formData.tradingStyle}
                          onChange={(e) => handleChange('tradingStyle', e.target.value)}
                          className="w-full bg-[#2b3139] border border-[#474d57] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-binance-yellow transition-colors appearance-none"
                       >
                          <option>Day Trader</option>
                          <option>Swing Trader</option>
                          <option>HODLer</option>
                          <option>Scalper</option>
                       </select>
                    ) : (
                       <div className="text-white text-base font-medium py-2">{formData.tradingStyle}</div>
                    )}
                 </div>

                 <div className="md:col-span-2 space-y-2">
                    <label className="text-[#848e9c] text-sm">Bio</label>
                    {isEditing ? (
                       <textarea 
                          value={formData.bio}
                          onChange={(e) => handleChange('bio', e.target.value)}
                          rows={3}
                          className="w-full bg-[#2b3139] border border-[#474d57] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-binance-yellow transition-colors resize-none"
                       />
                    ) : (
                       <div className="text-white text-base py-2 leading-relaxed">{formData.bio}</div>
                    )}
                 </div>
              </div>

              {isEditing && (
                 <div className="flex items-center gap-4 mt-8 pt-6 border-t border-[#2b3139]">
                    <button 
                       onClick={handleSave}
                       className="bg-binance-yellow hover:bg-binance-yellow-hover text-black font-semibold px-6 py-2 rounded-lg transition-colors"
                    >
                       Save Changes
                    </button>
                    <button 
                       onClick={() => setIsEditing(false)}
                       className="text-[#848e9c] hover:text-white font-medium px-4 py-2 transition-colors"
                    >
                       Cancel
                    </button>
                 </div>
              )}
           </div>

           {/* Preferences */}
           <div className="bg-[#1e2329] rounded-[24px] p-8 border border-[#2b3139]">
              <div className="flex items-center gap-3 mb-6">
                 <ThemeIcon className="w-6 h-6 text-[#848e9c]" />
                 <h2 className="text-xl font-bold text-white">Preferences</h2>
              </div>

              <div className="space-y-6">
                 <div className="flex items-center justify-between">
                    <div>
                       <h4 className="text-white font-medium mb-1">Trade Notifications</h4>
                       <p className="text-[#848e9c] text-sm">Receive alerts when your psychology targets are met.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                       <input 
                          type="checkbox" 
                          checked={formData.notifications}
                          onChange={(e) => handleChange('notifications', e.target.checked)}
                          className="sr-only peer" 
                       />
                       <div className="w-11 h-6 bg-[#474d57] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-binance-yellow"></div>
                    </label>
                 </div>

                 <div className="flex items-center justify-between">
                    <div>
                       <h4 className="text-white font-medium mb-1">Marketing Emails</h4>
                       <p className="text-[#848e9c] text-sm">Receive news about new mental assets.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                       <input 
                          type="checkbox" 
                          checked={formData.marketingEmails}
                          onChange={(e) => handleChange('marketingEmails', e.target.checked)}
                          className="sr-only peer" 
                       />
                       <div className="w-11 h-6 bg-[#474d57] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-binance-yellow"></div>
                    </label>
                 </div>
              </div>
           </div>

           {/* Payment Methods */}
           <div className="bg-[#1e2329] rounded-[24px] p-8 border border-[#2b3139] flex items-center justify-between opacity-50 cursor-not-allowed">
              <div className="flex items-center gap-3">
                 <PayIcon className="w-6 h-6 text-[#848e9c]" />
                 <div>
                    <h2 className="text-xl font-bold text-white">Payment Methods</h2>
                    <p className="text-[#848e9c] text-sm mt-1">Manage your connected bank accounts and cards.</p>
                 </div>
              </div>
              <button className="text-[#848e9c] border border-[#474d57] px-4 py-2 rounded-lg text-sm">Manage</button>
           </div>

        </div>
      </div>
    </div>
  );
};

export default UserProfile;
