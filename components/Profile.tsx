import React, { useState, useEffect } from 'react';
import { User as UserIcon, Mail, Phone, Shield, Bell, FileText, CheckCircle, AlertCircle, Lock, Edit2, Save, LogOut } from 'lucide-react';
import { FraudReport, User } from '../types';

interface ProfileProps {
  reports: FraudReport[];
  userData: User;
  onLogout: () => void;
  t: any;
}

const Profile: React.FC<ProfileProps> = ({ reports, userData, onLogout, t }) => {
  const [user, setUser] = useState({
    name: userData.name,
    email: userData.email,
    phone: userData.phone || '+91 98765 43210',
    role: 'Community Member'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true
  });

  // Filter reports to show "My Reports" - showing last 3 for demo purposes
  const myReports = reports.slice(-3).reverse();

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
       {/* Header / Info Section */}
       <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 bg-gradient-to-br from-emerald-100 to-orange-100 rounded-full flex items-center justify-center text-emerald-600 shadow-inner">
            <UserIcon className="w-10 h-10" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold text-slate-800">{user.name}</h2>
            <p className="text-slate-500">{user.role}</p>
            <div className="flex flex-wrap gap-3 mt-3 justify-center md:justify-start">
               <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                 <Shield className="w-3 h-3" /> {t.verified}
               </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
                onClick={() => setIsEditing(!isEditing)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium ${
                    isEditing 
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700' 
                    : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
            >
                {isEditing ? <><Save className="w-4 h-4" /> {t.save}</> : <><Edit2 className="w-4 h-4" /> {t.edit}</>}
            </button>
            <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 font-medium transition-colors"
            >
                <LogOut className="w-4 h-4" /> {t.logout}
            </button>
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Personal Details */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-fit">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <UserIcon className="w-5 h-5 text-slate-400" /> {t.personalDetails}
            </h3>
            <div className="space-y-6">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{t.fullName}</label>
                {isEditing ? (
                  <input 
                    type="text" 
                    value={user.name} 
                    onChange={e => setUser({...user, name: e.target.value})} 
                    className="w-full mt-1 border border-slate-300 rounded-md p-2 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                ) : (
                  <p className="text-slate-800 font-medium text-lg">{user.name}</p>
                )}
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{t.email}</label>
                <div className="flex items-center gap-2 mt-1">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <p className="text-slate-800">{user.email}</p>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{t.phone}</label>
                <div className="flex items-center gap-2 mt-1">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <p className="text-slate-800">{user.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Activity / Reports */}
          <div className="md:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
             <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-slate-400" /> {t.recentActivity}
                </h3>
                <span className="text-sm text-slate-500">{t.last30Days}</span>
             </div>
            
            <div className="space-y-4">
              {myReports.length > 0 ? myReports.map(report => (
                <div key={report.id} className="flex flex-col sm:flex-row sm:items-start gap-4 p-4 border border-slate-100 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div className={`mt-1 p-2 rounded-full shrink-0 ${
                    report.status === 'Resolved' ? 'bg-emerald-100 text-emerald-600' : 
                    report.status === 'Investigating' ? 'bg-orange-100 text-orange-600' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {report.status === 'Resolved' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-slate-800">{report.category}</h4>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize border ${
                             report.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                             report.status === 'Investigating' ? 'bg-orange-50 text-orange-700 border-orange-200' : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}>{report.status}</span>
                    </div>
                    <p className="text-sm text-slate-600 mt-1 line-clamp-1">{report.description}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                      <span>{new Date(report.timestamp).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{report.paymentMethod}</span>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-10 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                    <p className="text-slate-500">{t.noReports}</p>
                </div>
              )}
            </div>
          </div>
       </div>

       {/* Security Settings */}
       <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Bell className="w-5 h-5 text-slate-400" /> {t.notifications}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {/* Toggle 1 */}
             <div className="flex items-center justify-between p-4 border border-slate-100 rounded-lg bg-slate-50">
                <div className="flex items-center gap-3">
                    <div className="bg-white p-2 rounded-full shadow-sm text-orange-500">
                        <AlertCircle className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="font-medium text-slate-800">{t.fraudAlerts}</p>
                        <p className="text-xs text-slate-500">{t.fraudDesc}</p>
                    </div>
                </div>
                <button 
                    onClick={() => toggleNotification('email')}
                    className={`w-12 h-6 rounded-full transition-colors relative ${notifications.email ? 'bg-emerald-600' : 'bg-slate-300'}`}
                >
                    <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${notifications.email ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
             </div>

             {/* Toggle 2 */}
             <div className="flex items-center justify-between p-4 border border-slate-100 rounded-lg bg-slate-50">
                <div className="flex items-center gap-3">
                    <div className="bg-white p-2 rounded-full shadow-sm text-emerald-500">
                        <Lock className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="font-medium text-slate-800">{t.twoFactor}</p>
                        <p className="text-xs text-slate-500">{t.twoFactorDesc}</p>
                    </div>
                </div>
                <button className="text-emerald-600 text-sm font-semibold hover:underline">{t.configure}</button>
             </div>
          </div>
       </div>
    </div>
  );
};

export default Profile;