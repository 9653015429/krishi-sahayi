import { useState } from 'react';
import { Header } from './components/Header';
import { ChatInterface } from './components/ChatInterface';
import { CategorySelector } from './components/CategorySelector';
import { LanguageProvider, useLanguage } from './components/LanguageProvider';
import { VoiceProvider } from './components/VoiceProvider';
import { UserAuth } from './components/UserAuth';
import { Analytics } from './components/Analytics';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { LanguageWelcomeBanner } from './components/LanguageWelcomeBanner';
import { QuickLanguageSwitch } from './components/QuickLanguageSwitch';
import { LanguageHelpTooltip } from './components/LanguageHelpTooltip';
import { ServerStatus } from './components/ServerStatus';
import { Leaf, MessageCircle, Mic, MicOff, Volume2, VolumeX, BarChart3, Languages, Globe } from 'lucide-react';
import { Button } from './components/ui/button';

function AppContent() {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  const [isSpeechEnabled, setIsSpeechEnabled] = useState(true);
  const [currentView, setCurrentView] = useState<'home' | 'chat' | 'analytics'>('home');
  const [currentUser, setCurrentUser] = useState<any>(null);
  const { t, language } = useLanguage();

  const startChat = (category?: string) => {
    if (category) {
      setSelectedCategory(category);
    }
    setCurrentView('chat');
  };

  const goHome = () => {
    setCurrentView('home');
    setSelectedCategory('');
  };

  const showAnalytics = () => {
    setCurrentView('analytics');
  };

  return (
    <VoiceProvider>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
        {/* Language Welcome Banner */}
        <LanguageWelcomeBanner />
        
        {/* Language Help Tooltip */}
        <LanguageHelpTooltip />
        
        <Header onHome={goHome} currentView={currentView} />
        
        {/* Controls */}
        <div className="fixed top-20 right-4 z-40 flex flex-wrap gap-2 max-w-xs">
          <LanguageSwitcher />
          <UserAuth onUserChange={setCurrentUser} />
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
            className={`${isVoiceEnabled ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' : ''} shadow-lg`}
            title={t(isVoiceEnabled ? 'voice.enabled' : 'voice.disabled')}
          >
            {isVoiceEnabled ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsSpeechEnabled(!isSpeechEnabled)}
            className={`${isSpeechEnabled ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' : ''} shadow-lg`}
            title={t(isSpeechEnabled ? 'speech.enabled' : 'speech.disabled')}
          >
            {isSpeechEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </Button>
          {/* Translation indicator */}
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 text-purple-700 dark:text-purple-300 px-3 py-1 text-xs rounded-lg shadow-lg border border-purple-200 dark:border-purple-700 font-medium">
            <Globe className="h-3 w-3 inline mr-1" />
            ML↔HI↔EN
          </div>
        </div>

        <main className="container mx-auto px-4 py-6">
          {currentView === 'home' ? (
            <div className="max-w-4xl mx-auto">
              {/* Welcome Section */}
              <div className="text-center mb-12">
                <div className="flex items-center justify-center mb-6">
                  <Leaf className="h-16 w-16 text-green-600 mr-4" />
                  <div>
                    <h1 className="text-4xl mb-2 text-green-800 dark:text-green-200">{t('app.title')}</h1>
                    <p className="text-xl text-green-700 dark:text-green-300">Krishi Sahayi</p>
                  </div>
                </div>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-2">
                  {t('app.subtitle')}
                </p>
                <p className="text-base text-gray-600 dark:text-gray-400">
                  {t('app.description')}
                </p>
              </div>

              {/* Quick Start */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8">
                <div className="flex items-center mb-6">
                  <MessageCircle className="h-8 w-8 text-green-600 mr-3" />
                  <h2 className="text-2xl text-gray-800 dark:text-gray-200">{t('home.welcome')}</h2>
                </div>
                <Button 
                  onClick={() => startChat()}
                  className="w-full text-lg py-6 bg-green-600 hover:bg-green-700 text-white rounded-xl"
                >
                  <MessageCircle className="h-6 w-6 mr-3" />
                  {t('home.startChat')}
                </Button>
              </div>

              {/* Category Selection */}
              <CategorySelector onCategorySelect={startChat} />

              {/* Features */}
              <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mt-12">
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                  <Mic className="h-12 w-12 text-blue-600 mb-4" />
                  <h3 className="text-lg mb-2 text-gray-800 dark:text-gray-200">{t('home.features.voice')}</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {t('home.features.voiceDesc')}
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                  <Languages className="h-12 w-12 text-purple-600 mb-4" />
                  <h3 className="text-lg mb-2 text-gray-800 dark:text-gray-200">
                    {language === 'ml' ? 'വിവർത്തനം' : language === 'hi' ? 'अनुवाद' : 'Translation'}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {language === 'ml' ? 'മലയാളം, ഹിന്ദി, ഇംഗ്ലീഷ് എന്നീ ഭാഷകളിൽ സംസാരിക്കാം' : 
                     language === 'hi' ? 'मलयालम, हिंदी, अंग्रेजी में बात करें' : 
                     'Chat in Malayalam, Hindi, and English'}
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                  <Leaf className="h-12 w-12 text-green-600 mb-4" />
                  <h3 className="text-lg mb-2 text-gray-800 dark:text-gray-200">{t('home.features.expert')}</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {t('home.features.expertDesc')}
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                  <MessageCircle className="h-12 w-12 text-indigo-600 mb-4" />
                  <h3 className="text-lg mb-2 text-gray-800 dark:text-gray-200">{t('home.features.instant')}</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {t('home.features.instantDesc')}
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg cursor-pointer hover:shadow-xl transition-shadow" onClick={showAnalytics}>
                  <BarChart3 className="h-12 w-12 text-orange-600 mb-4" />
                  <h3 className="text-lg mb-2 text-gray-800 dark:text-gray-200">{t('home.features.analytics')}</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {t('home.features.analyticsDesc')}
                  </p>
                </div>
              </div>
            </div>
          ) : currentView === 'chat' ? (
            <ChatInterface 
              selectedCategory={selectedCategory}
              isVoiceEnabled={isVoiceEnabled}
              isSpeechEnabled={isSpeechEnabled}
              onBack={goHome}
            />
          ) : (
            <Analytics />
          )}
        </main>
        
        {/* Language Assistance */}
        <QuickLanguageSwitch />
        
        {/* Server Status Indicator */}
        <ServerStatus />
      </div>
    </VoiceProvider>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}