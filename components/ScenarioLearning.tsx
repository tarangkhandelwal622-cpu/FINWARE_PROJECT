import React, { useState } from 'react';
import { getScenarios } from '../constants';
import { ChevronRight, Clock, Shield } from 'lucide-react';
import { Language } from '../types';

interface ScenarioLearningProps {
  t: any;
  lang: Language;
}

const ScenarioLearning: React.FC<ScenarioLearningProps> = ({ t, lang }) => {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(null);

  const scenarios = getScenarios(lang);
  const activeScenario = scenarios.find(s => s.id === selectedScenarioId);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">{t.title}</h2>
        <p className="text-slate-600">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Scenario List */}
        <div className="col-span-1 space-y-3">
          {scenarios.map((scenario) => (
            <button
              key={scenario.id}
              onClick={() => setSelectedScenarioId(scenario.id)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between group ${
                selectedScenarioId === scenario.id
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-md'
                  : 'bg-white border-slate-200 hover:border-orange-300 text-slate-700 hover:bg-orange-50'
              }`}
            >
              <span className="font-medium">{scenario.title}</span>
              <ChevronRight className={`w-5 h-5 ${selectedScenarioId === scenario.id ? 'text-white' : 'text-slate-400 group-hover:text-orange-400'}`} />
            </button>
          ))}
        </div>

        {/* Details View */}
        <div className="col-span-1 md:col-span-2">
          {activeScenario ? (
            <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-800">{activeScenario.title}</h3>
                  <p className="text-slate-600 mt-2">{activeScenario.description}</p>
                </div>
                <div className="bg-emerald-50 p-3 rounded-full hidden sm:block">
                  <Shield className="w-8 h-8 text-emerald-600" />
                </div>
              </div>

              <div className="grid gap-6">
                <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
                  <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <span className="bg-slate-800 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                    {t.steps}
                  </h4>
                  <ul className="space-y-3">
                    {activeScenario.steps.map((step, idx) => (
                      <li key={idx} className="flex gap-3 text-slate-700">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 shrink-0" />
                        {step}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-4 border-t border-slate-200 flex items-center gap-2 text-sm text-slate-500">
                    <Clock className="w-4 h-4" />
                    {t.estimatedTime}: {activeScenario.estimatedResolution}
                  </div>
                </div>

                <div className="bg-emerald-50 p-5 rounded-lg border border-emerald-100">
                  <h4 className="font-semibold text-emerald-900 mb-3">{t.prevention}</h4>
                  <ul className="space-y-2">
                    {activeScenario.prevention.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-emerald-800">
                        <Shield className="w-4 h-4 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-slate-100 rounded-xl border-2 border-dashed border-slate-300 text-slate-400">
              <Shield className="w-12 h-12 mb-4 opacity-50" />
              <p>{t.selectPrompt}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScenarioLearning;