import React from 'react';
import { ShieldAlert, BarChart3, BookOpen, Activity, User, Fingerprint, MessageSquare, Globe } from 'lucide-react';
import { Language } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentLang: Language;
  setLang: (lang: Language) => void;
  t: any;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, currentLang, setLang, t }) => {
  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'assessment', label: t.assessment, icon: <Activity className="w-5 h-5" /> },
    { id: 'community', label: t.community, icon: <MessageSquare className="w-5 h-5" /> },
    { id: 'scenarios', label: t.scenarios, icon: <BookOpen className="w-5 h-5" /> },
    { id: 'report', label: t.report, icon: <ShieldAlert className="w-5 h-5" /> },
    { id: 'profile', label: t.profile, icon: <User className="w-5 h-5" /> },
  ];

  return (
    <nav className="bg-emerald-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 p-1.5 rounded-lg shadow-md shadow-orange-600/20">
              <Fingerprint className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">Fin<span className="text-orange-400">Ware</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-baseline space-x-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === item.id
                      ? 'bg-emerald-800 text-orange-400'
                      : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
            
            <div className="ml-4 pl-4 border-l border-emerald-700 flex items-center">
              <Globe className="w-4 h-4 text-emerald-300 mr-2" />
              <select 
                value={currentLang}
                onChange={(e) => setLang(e.target.value as Language)}
                className="bg-emerald-800 text-white text-sm rounded border-none focus:ring-0 cursor-pointer py-1 px-2"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="mr">मराठी (Marathi)</option>
                <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
              </select>
            </div>
          </div>
          
          {/* Mobile menu button simplified for this demo */}
          <div className="md:hidden flex items-center gap-3">
             <select 
                value={currentLang}
                onChange={(e) => setLang(e.target.value as Language)}
                className="bg-emerald-800 text-white text-xs rounded border-none focus:ring-0 cursor-pointer py-1 px-1"
              >
                <option value="en">EN</option>
                <option value="hi">HI</option>
                <option value="mr">MR</option>
                <option value="pa">PA</option>
              </select>
            <button className="text-emerald-100 hover:text-white">
              {t.menu}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;