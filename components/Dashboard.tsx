import React, { useMemo, useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, Legend, PieChart, Pie, Cell 
} from 'recharts';
import { FraudReport } from '../types';
import { AlertOctagon, TrendingUp, Users, ArrowRight, X, ShieldAlert, BookOpen, AlertTriangle } from 'lucide-react';

interface DashboardProps {
  reports: FraudReport[];
  t: any;
}

const COLORS = ['#10b981', '#f97316', '#ef4444', '#3b82f6', '#8b5cf6', '#64748b'];

interface CaseStudy {
  title: string;
  story: string;
  impact: string;
  prevention: string[];
}

const Dashboard: React.FC<DashboardProps> = ({ reports, t }) => {
  const [showModal, setShowModal] = useState(false);
  
  const stats = useMemo(() => {
    const categoryCount: Record<string, number> = {};
    const methodCount: Record<string, number> = {};
    const timelineData: Record<string, number> = {};

    reports.forEach(r => {
      // Category Stats
      categoryCount[r.category] = (categoryCount[r.category] || 0) + 1;
      
      // Method Stats
      methodCount[r.paymentMethod] = (methodCount[r.paymentMethod] || 0) + 1;

      // Timeline (Simulated monthly for this demo dataset)
      const date = new Date(r.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      timelineData[date] = (timelineData[date] || 0) + 1;
    });

    const categoryData = Object.keys(categoryCount).map(k => ({ name: k, count: categoryCount[k] }));
    const methodData = Object.keys(methodCount).map(k => ({ name: k, value: methodCount[k] }));
    const lineData = Object.keys(timelineData).map(k => ({ date: k, reports: timelineData[k] }));

    return { categoryData, methodData, lineData, total: reports.length };
  }, [reports]);

  // Determine Top Threat
  const topThreat = useMemo(() => {
    const topCat = stats.categoryData.sort((a,b) => b.count - a.count)[0];
    const topMet = stats.methodData.sort((a,b) => b.value - a.value)[0];

    if (!topCat && !topMet) return { name: 'None', count: 0, type: 'General' };
    if (!topCat) return { name: topMet.name, count: topMet.value, type: 'Payment Method' };
    if (!topMet) return { name: topCat.name, count: topCat.count, type: 'Fraud Category' };

    return topCat.count >= topMet.value 
      ? { name: topCat.name, count: topCat.count, type: 'Fraud Category' }
      : { name: topMet.name, count: topMet.value, type: 'Payment Method' };
  }, [stats]);

  // Use the template from translations and replace {threat} with the actual threat name
  const storyContent = t.analysisContent 
    ? t.analysisContent.replace('{threat}', topThreat.name) 
    : `We have detected a rise in ${topThreat.name} cases. Please exercise caution.`;

  const caseStudy: CaseStudy = {
    title: `${topThreat.name} Alert`,
    story: storyContent,
    impact: t.impact + ": High",
    prevention: ["Verify details before transaction", "Do not share OTP/PIN", "Report suspicious activity immediately"]
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6 relative">
      
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
          <div className="bg-emerald-100 p-3 rounded-full text-emerald-600">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">{t.totalReports}</p>
            <h3 className="text-2xl font-bold text-slate-800">{stats.total}</h3>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 relative overflow-hidden group">
          <div className="flex items-center gap-4 relative z-10">
            <div className="bg-red-100 p-3 rounded-full text-red-600">
              <AlertOctagon className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-500">{t.topThreat}</p>
              <h3 className="text-xl font-bold text-slate-800 line-clamp-1">
                {topThreat.name}
              </h3>
            </div>
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="mt-3 text-xs font-semibold text-red-600 flex items-center gap-1 bg-red-50 px-3 py-1.5 rounded-full hover:bg-red-100 transition-colors w-fit"
          >
            {t.readAnalysis} <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
          <div className="bg-orange-100 p-3 rounded-full text-orange-600">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">{t.communityAlerts}</p>
            <h3 className="text-2xl font-bold text-slate-800">{t.active}</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - Categories */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">{t.categoriesChart}</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.categoryData} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12}} />
                <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '8px' }} />
                <Bar dataKey="count" fill="#10b981" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart - Payment Methods */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">{t.methodsChart}</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.methodData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stats.methodData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Line Chart - Trends */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-800 mb-6">{t.trendChart}</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats.lineData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line type="monotone" dataKey="reports" stroke="#f97316" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden">
            <div className="bg-red-600 p-6 text-white flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <ShieldAlert className="w-6 h-6 text-white" />
                  <span className="bg-white/20 px-2 py-0.5 rounded text-xs font-semibold tracking-wider">{t.criticalAlert}</span>
                </div>
                <h2 className="text-2xl font-bold">{caseStudy.title}</h2>
              </div>
              <button onClick={() => setShowModal(false)} className="text-white/80 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wide mb-2">{t.story}</h3>
                <p className="text-slate-700 leading-relaxed text-lg border-l-4 border-red-200 pl-4">
                  {caseStudy.story}
                </p>
              </div>

              <div className="flex items-center gap-2 mb-6 bg-red-50 p-3 rounded-lg border border-red-100">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="font-semibold text-red-800">{t.impact}: {caseStudy.impact}</span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wide mb-3">{t.prevention}</h3>
                <ul className="space-y-3">
                  {caseStudy.prevention.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="bg-emerald-100 p-1 rounded-full mt-0.5">
                         <div className="w-2 h-2 bg-emerald-600 rounded-full" />
                      </div>
                      <span className="text-slate-700 font-medium">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end">
                <button 
                  onClick={() => setShowModal(false)}
                  className="px-6 py-2.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 font-medium transition-colors"
                >
                  {t.gotIt}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;