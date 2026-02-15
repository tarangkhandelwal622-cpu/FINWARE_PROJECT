import React, { useState, useEffect } from 'react';
import { getRiskQuestions } from '../constants';
import { ShieldCheck, AlertTriangle, AlertOctagon, RefreshCw } from 'lucide-react';
import { RiskProfile, Language } from '../types';

interface RiskAssessmentProps {
  t: any;
  lang: Language;
}

const RiskAssessment: React.FC<RiskAssessmentProps> = ({ t, lang }) => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<RiskProfile | null>(null);
  
  // Reload questions when lang changes, but keep state logic simple
  const questions = getRiskQuestions(lang);

  const handleAnswer = (id: number, answer: string) => {
    setAnswers(prev => ({ ...prev, [id]: answer }));
  };

  const calculateRisk = () => {
    let riskScore = 0;
    const breakdown: string[] = [];

    questions.forEach(q => {
      if (answers[q.id] === q.riskAnswer) {
        riskScore += q.weight;
        breakdown.push(q.question);
      }
    });

    let level: 'Low' | 'Moderate' | 'High' = 'Low';
    if (riskScore > 60) level = 'High';
    else if (riskScore > 30) level = 'Moderate';

    setResult({
      score: riskScore,
      level,
      breakdown
    });
  };

  const reset = () => {
    setAnswers({});
    setResult(null);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-md overflow-hidden p-6 mb-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">{t.title}</h2>
        <p className="text-slate-600 mb-6">{t.subtitle}</p>

        {!result ? (
          <div className="space-y-6">
            {questions.map((q) => (
              <div key={q.id} className="border-b border-slate-100 pb-4 last:border-0">
                <p className="text-lg font-medium text-slate-700 mb-3">{q.question}</p>
                <div className="flex gap-4">
                  <button
                    onClick={() => handleAnswer(q.id, 'Yes')}
                    className={`px-6 py-2 rounded-full border transition-all ${
                      answers[q.id] === 'Yes' 
                        ? 'bg-emerald-600 text-white border-emerald-600' 
                        : 'bg-white text-slate-600 border-slate-300 hover:bg-emerald-50'
                    }`}
                  >
                    {t.yes}
                  </button>
                  <button
                    onClick={() => handleAnswer(q.id, 'No')}
                    className={`px-6 py-2 rounded-full border transition-all ${
                      answers[q.id] === 'No' 
                        ? 'bg-emerald-600 text-white border-emerald-600' 
                        : 'bg-white text-slate-600 border-slate-300 hover:bg-emerald-50'
                    }`}
                  >
                    {t.no}
                  </button>
                </div>
              </div>
            ))}
            
            <button
              onClick={calculateRisk}
              disabled={Object.keys(answers).length !== questions.length}
              className="w-full bg-emerald-900 text-white py-3 rounded-lg font-semibold hover:bg-emerald-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {t.analyzeBtn}
            </button>
          </div>
        ) : (
          <div className="animate-fade-in">
            <div className={`p-6 rounded-lg mb-6 text-center ${
              result.level === 'High' ? 'bg-red-50 border border-red-200' :
              result.level === 'Moderate' ? 'bg-orange-50 border border-orange-200' :
              'bg-emerald-50 border border-emerald-200'
            }`}>
              <div className="flex justify-center mb-4">
                {result.level === 'High' && <AlertOctagon className="w-16 h-16 text-red-500" />}
                {result.level === 'Moderate' && <AlertTriangle className="w-16 h-16 text-orange-500" />}
                {result.level === 'Low' && <ShieldCheck className="w-16 h-16 text-emerald-500" />}
              </div>
              <h3 className="text-3xl font-bold text-slate-800 mb-1">{result.score}/100</h3>
              <p className={`text-lg font-semibold mb-4 ${
                result.level === 'High' ? 'text-red-600' :
                result.level === 'Moderate' ? 'text-orange-600' :
                'text-emerald-600'
              }`}>
                {result.level} {t.riskProfile}
              </p>
              <p className="text-slate-600 max-w-md mx-auto">
                {result.level === 'Low' 
                  ? t.lowMsg 
                  : t.highMsg}
              </p>
            </div>

            {result.breakdown.length > 0 && (
              <div className="bg-slate-50 p-4 rounded-lg mb-6">
                <h4 className="font-semibold text-slate-800 mb-2">{t.improvements}</h4>
                <ul className="list-disc list-inside space-y-1 text-slate-700">
                  {result.breakdown.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <button
              onClick={reset}
              className="flex items-center justify-center gap-2 w-full border-2 border-slate-200 text-slate-600 py-3 rounded-lg font-semibold hover:bg-white transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              {t.retake}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RiskAssessment;