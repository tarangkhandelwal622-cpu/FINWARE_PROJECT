import React, { useState } from 'react';
import { PaymentMethod, FraudReport } from '../types';
import { analyzeFraudReport } from '../services/geminiService';
import { Loader2, AlertTriangle, Send, CheckCircle2, Bot, Users } from 'lucide-react';

interface ReportFormProps {
  onReportSubmit: (report: FraudReport) => void;
  onViewRelated: (category: string) => void;
  t: any;
}

const ReportForm: React.FC<ReportFormProps> = ({ onReportSubmit, onViewRelated, t }) => {
  const [description, setDescription] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<string>(PaymentMethod.UPI);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<Partial<FraudReport> | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsAnalyzing(true);
    
    // Simulate API delay for UX
    await new Promise(resolve => setTimeout(resolve, 800));

    const analysis = await analyzeFraudReport(description, paymentMethod);
    
    const newReport: FraudReport = {
      id: Math.random().toString(36).substr(2, 9),
      description,
      paymentMethod,
      timestamp: new Date().toISOString(),
      category: analysis.category || 'Unclassified',
      confidence: analysis.confidence || 0,
      aiAdvice: analysis.aiAdvice || 'Contact support.',
      status: 'New'
    };

    setResult(newReport);
    onReportSubmit(newReport);
    setIsAnalyzing(false);
  };

  const resetForm = () => {
    setDescription('');
    setPaymentMethod(PaymentMethod.UPI);
    setResult(null);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
          <div className="flex items-center gap-3 mb-1">
             <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                <Bot className="w-6 h-6" />
             </div>
             <h2 className="text-xl font-bold text-slate-800">{t.title}</h2>
          </div>
          <p className="text-slate-500 text-sm ml-11">
            {t.subtitle}
          </p>
        </div>

        {!result ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">{t.methodLabel}</label>
              <select 
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              >
                {Object.values(PaymentMethod).map((method) => (
                  <option key={method} value={method}>{method}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">{t.descLabel}</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.descPlaceholder}
                className="w-full h-32 rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none resize-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isAnalyzing || !description}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {t.analyzing}
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  {t.analyzeBtn}
                </>
              )}
            </button>
          </form>
        ) : (
          <div className="p-6 animate-fade-in">
            <div className="flex items-center gap-3 text-emerald-600 mb-6">
              <CheckCircle2 className="w-8 h-8" />
              <h3 className="text-xl font-bold">{t.solutionGenerated}</h3>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{t.detectedIssue}</span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-lg font-medium text-slate-900">{result.category}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    result.confidence! > 0.8 ? 'bg-emerald-100 text-emerald-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {(result.confidence! * 100).toFixed(0)}% {t.confidence}
                  </span>
                </div>
              </div>

              <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5" />
                  <div>
                    <span className="text-sm font-bold text-orange-800 uppercase block mb-1">{t.aiAdvice}</span>
                    <p className="text-orange-900 leading-relaxed whitespace-pre-wrap">{result.aiAdvice}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3 pt-6 border-t border-slate-100">
               <button
                  onClick={() => onViewRelated(result.category!)}
                  className="w-full bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
               >
                  <Users className="w-5 h-5" />
                  {t.viewRelated}
               </button>

               <button
                onClick={resetForm}
                className="w-full bg-white border-2 border-slate-200 text-slate-700 hover:bg-slate-50 py-2.5 rounded-lg font-medium transition-colors"
              >
                {t.askAnother}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportForm;