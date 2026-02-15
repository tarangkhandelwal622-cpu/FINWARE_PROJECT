import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import RiskAssessment from './components/RiskAssessment';
import ScenarioLearning from './components/ScenarioLearning';
import ReportForm from './components/ReportForm';
import Profile from './components/Profile';
import Auth from './components/Auth';
import CommunityFeed from './components/CommunityFeed';
import { getMockReports, getMockCommunityPosts } from './constants';
import { FraudReport, User, CommunityPost, Language } from './types';
import { Megaphone, X } from 'lucide-react';
import { translations } from './translations';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [language, setLanguage] = useState<Language>('en');
  const [feedFilter, setFeedFilter] = useState<string | null>(null);
  
  // Initialize data based on language (in a real app, this might trigger an API refetch)
  const [reports, setReports] = useState<FraudReport[]>(getMockReports('en'));
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(getMockCommunityPosts('en'));
  const [emergingAlert, setEmergingAlert] = useState<string | null>(null);

  const t = translations[language];

  // Reload mock data when language changes (for demo purposes)
  useEffect(() => {
    setReports(getMockReports(language));
    setCommunityPosts(getMockCommunityPosts(language));
  }, [language]);

  // Emerging Fraud Alert System Logic
  useEffect(() => {
    // Basic anomaly detection: Check if the last 3 reports are the same category
    if (reports.length > 3) {
      const last3 = reports.slice(-3);
      const category = last3[0].category;
      const isTrend = last3.every(r => r.category === category);
      
      if (isTrend) {
        setEmergingAlert(language === 'hi' 
          ? `उभरता हुआ धोखाधड़ी अलर्ट: हाल ही में "${category}" की उच्च मात्रा में रिपोर्ट की गई।`
          : `Emerging Fraud Alert: High volume of "${category}" reported recently.`);
      }
    }
  }, [reports, language]);

  const handleNewReport = (report: FraudReport) => {
    setReports(prev => [...prev, report]);
  };

  const handleViewRelatedPosts = (category: string) => {
    setFeedFilter(category);
    setActiveTab('community');
  };

  const handleNewPost = (content: string) => {
    const newPost: CommunityPost = {
      id: Math.random().toString(36).substr(2, 9),
      user: user?.name || 'Anonymous',
      handle: '@' + (user?.name.toLowerCase().replace(/\s/g, '_') || 'user'),
      content: content,
      timestamp: language === 'hi' ? 'अभी' : 'Just now',
      likes: 0,
      comments: 0,
      tags: [] // In a real app, we'd extract hashtags here
    };
    setCommunityPosts(prev => [newPost, ...prev]);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('dashboard');
  };

  // If no user is logged in, show Auth screen
  if (!user) {
    return <Auth onLogin={setUser} t={t.auth} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      
      {emergingAlert && (
        <div className="bg-red-600 text-white px-4 py-3 shadow-md flex items-center justify-between animate-fade-in-down sticky top-0 z-[60]">
          <div className="flex items-center gap-3 container mx-auto max-w-7xl">
            <Megaphone className="w-5 h-5 animate-pulse" />
            <span className="font-semibold text-sm md:text-base">{emergingAlert}</span>
          </div>
          <button onClick={() => setEmergingAlert(null)} className="text-white/80 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        currentLang={language} 
        setLang={setLanguage}
        t={t.navbar}
      />

      <main className="flex-grow container mx-auto px-4 py-8">
        {activeTab === 'dashboard' && <Dashboard reports={reports} t={t.dashboard} />}
        {activeTab === 'assessment' && <RiskAssessment t={t.assessment} lang={language} />}
        {activeTab === 'community' && (
          <CommunityFeed 
            posts={communityPosts} 
            currentUser={user} 
            onAddPost={handleNewPost} 
            t={t.community} 
            filter={feedFilter}
            onClearFilter={() => setFeedFilter(null)}
          />
        )}
        {activeTab === 'scenarios' && <ScenarioLearning t={t.scenarios} lang={language} />}
        {activeTab === 'report' && (
          <ReportForm 
            onReportSubmit={handleNewReport} 
            onViewRelated={handleViewRelatedPosts}
            t={t.report} 
          />
        )}
        {activeTab === 'profile' && <Profile reports={reports} userData={user} onLogout={handleLogout} t={t.profile} />}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© 2024 FinWare. {language === 'hi' ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'}</p>
          <p className="mt-2">
            {language === 'hi' 
              ? 'यह एक डेमो एप्लिकेशन है। आपातकालीन धोखाधड़ी रिपोर्टिंग के लिए, 1930 (साइबर क्राइम हेल्पलाइन) पर कॉल करें।'
              : 'This is a demo application. For emergency fraud reporting, call 1930 (Cyber Crime Helpline).'
            }
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;