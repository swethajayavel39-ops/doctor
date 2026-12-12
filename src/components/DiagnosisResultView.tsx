import React, { useState } from 'react';
import { 
  DiagnosisResult, 
  HealthStatus, 
  SeverityLevel 
} from '../types';
import { 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  Bug, 
  Sprout, 
  Sun, 
  Droplet, 
  Layers, 
  Wind, 
  Thermometer, 
  FlaskConical, 
  ArrowLeft, 
  Share2, 
  Bookmark, 
  BookmarkCheck, 
  Printer, 
  HelpCircle,
  Leaf,
  Check
} from 'lucide-react';

interface DiagnosisResultViewProps {
  diagnosis: DiagnosisResult;
  onReset: () => void;
  onSaveToHistory: (diagnosis: DiagnosisResult) => void;
  isSaved?: boolean;
}

export const DiagnosisResultView: React.FC<DiagnosisResultViewProps> = ({
  diagnosis,
  onReset,
  onSaveToHistory,
  isSaved = false,
}) => {
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [savedLocally, setSavedLocally] = useState<boolean>(isSaved);

  const toggleStep = (index: number) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleSave = () => {
    onSaveToHistory(diagnosis);
    setSavedLocally(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const getStatusBadge = (status: HealthStatus) => {
    switch (status) {
      case 'Healthy':
        return {
          bg: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-600" />,
          dot: 'bg-emerald-500'
        };
      case 'Attention Needed':
        return {
          bg: 'bg-amber-100 text-amber-900 border-amber-300',
          icon: <AlertTriangle className="w-4 h-4 text-amber-600" />,
          dot: 'bg-amber-500'
        };
      case 'Diseased':
        return {
          bg: 'bg-rose-100 text-rose-900 border-rose-300',
          icon: <ShieldAlert className="w-4 h-4 text-rose-600" />,
          dot: 'bg-rose-500'
        };
      case 'Pest Infestation':
        return {
          bg: 'bg-orange-100 text-orange-900 border-orange-300',
          icon: <Bug className="w-4 h-4 text-orange-600" />,
          dot: 'bg-orange-500'
        };
      case 'Nutrient Deficiency':
        return {
          bg: 'bg-purple-100 text-purple-900 border-purple-300',
          icon: <FlaskConical className="w-4 h-4 text-purple-600" />,
          dot: 'bg-purple-500'
        };
      default:
        return {
          bg: 'bg-stone-100 text-stone-800 border-stone-300',
          icon: <Leaf className="w-4 h-4 text-stone-600" />,
          dot: 'bg-stone-500'
        };
    }
  };

  const getSeverityBadge = (severity: SeverityLevel) => {
    switch (severity) {
      case 'High':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Low':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'None':
      default:
        return 'bg-stone-50 text-stone-600 border-stone-200';
    }
  };

  const statusStyle = getStatusBadge(diagnosis.healthStatus);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          id="btn-back-to-scan"
          onClick={onReset}
          className="px-4 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-stone-700 font-semibold text-sm flex items-center gap-2 transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Diagnose Another Plant</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            id="btn-save-diagnosis"
            onClick={handleSave}
            disabled={savedLocally}
            className={`px-4 py-2 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all cursor-pointer shadow-sm ${
              savedLocally
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {savedLocally ? (
              <>
                <BookmarkCheck className="w-4 h-4 text-emerald-700" />
                <span>Saved to History</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4" />
                <span>Save Report</span>
              </>
            )}
          </button>

          <button
            type="button"
            id="btn-print-report"
            onClick={handlePrint}
            className="p-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-stone-700 text-sm transition-all cursor-pointer shadow-sm"
            title="Print or Save as PDF"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Diagnosis Summary Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-xl shadow-stone-200/40">
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
          {/* Photo Thumbnail */}
          {diagnosis.imageUrl && (
            <div className="w-full md:w-48 aspect-square rounded-2xl overflow-hidden border-2 border-stone-200 shrink-0 bg-stone-100 shadow-inner">
              <img
                src={diagnosis.imageUrl}
                alt={diagnosis.plantName}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Core Info */}
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${statusStyle.bg}`}>
                {statusStyle.icon}
                <span>{diagnosis.healthStatus}</span>
              </span>

              {diagnosis.severity !== 'None' && (
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getSeverityBadge(diagnosis.severity)}`}>
                  Severity: {diagnosis.severity}
                </span>
              )}

              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-stone-100 text-stone-700 border border-stone-200">
                Confidence: {diagnosis.confidenceScore}%
              </span>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                {diagnosis.plantName}
              </h2>
              <p className="text-xs sm:text-sm text-stone-500 italic mt-0.5">
                Botanical: {diagnosis.scientificName}
              </p>
            </div>

            {/* Condition Title */}
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/80">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block mb-1">
                Detected Condition / Disease
              </span>
              <p className="text-base font-bold text-stone-900">
                {diagnosis.diseaseName}
              </p>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed">
              {diagnosis.summary}
            </p>
          </div>
        </div>
      </div>

      {/* Non-Plant Notice if applicable */}
      {!diagnosis.isPlant && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-sm flex items-center gap-3">
          <HelpCircle className="w-5 h-5 text-amber-600 shrink-0" />
          <div>
            <p className="font-bold">Plant Not Detected Clearly</p>
            <p className="text-amber-800 text-xs mt-0.5">
              Our botanical vision model had difficulty recognizing typical plant foliage in this photo. For best results, please take a close-up photo of the leaves, stems, or blossoms in good lighting.
            </p>
          </div>
        </div>
      )}

      {/* Grid: Symptoms & Root Causes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Symptoms Observed */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-stone-100">
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-stone-900 text-base">Observed Symptoms</h3>
          </div>
          <ul className="space-y-2.5">
            {diagnosis.symptoms.map((symptom, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                <span>{symptom}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Probable Causes */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-stone-100">
            <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-stone-900 text-base">Probable Causes</h3>
          </div>
          <ul className="space-y-2.5">
            {diagnosis.causes.map((cause, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-2" />
                <span>{cause}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Immediate Treatment Plan with Interactive Checkboxes */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-200/80 shadow-sm space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-stone-900 text-lg">Actionable Treatment Plan</h3>
              <p className="text-xs text-stone-500">Step-by-step remedies to heal your plant. Check off tasks as you complete them.</p>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
            {Object.values(completedSteps).filter(Boolean).length} of {diagnosis.treatments.length} done
          </span>
        </div>

        <div className="space-y-3">
          {diagnosis.treatments.map((step, idx) => {
            const isDone = !!completedSteps[idx];
            return (
              <div
                key={idx}
                onClick={() => toggleStep(idx)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                  isDone
                    ? 'bg-emerald-50/70 border-emerald-300'
                    : 'bg-stone-50/60 hover:bg-stone-100/70 border-stone-200'
                }`}
              >
                <button
                  type="button"
                  className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isDone
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-stone-300 bg-white'
                  }`}
                >
                  {isDone && <Check className="w-4 h-4 stroke-[3]" />}
                </button>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Step {idx + 1}</span>
                  </div>
                  <p className={`text-sm ${isDone ? 'line-through text-stone-400' : 'text-stone-800 font-medium'}`}>
                    {step}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Natural & Organic Home Remedies */}
        {diagnosis.naturalRemedies && diagnosis.naturalRemedies.length > 0 && (
          <div className="mt-6 pt-5 border-t border-stone-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-3 flex items-center gap-1.5">
              <Leaf className="w-4 h-4 text-emerald-600" />
              <span>Organic & Natural Home Remedies</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {diagnosis.naturalRemedies.map((remedy, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-200/60 text-xs sm:text-sm text-stone-800 flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>{remedy}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Prevention Tips */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-sm space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-stone-100">
          <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-stone-900 text-lg">Prevention & Long-Term Habits</h3>
            <p className="text-xs text-stone-500">Prevent this condition from returning to your garden or house plants.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {diagnosis.preventionTips.map((tip, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Plant Care Blueprint */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-sm space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-stone-100">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
            <Leaf className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-stone-900 text-lg">Optimal Plant Care Guide</h3>
            <p className="text-xs text-stone-500">Essential environmental specs tailored for {diagnosis.plantName}.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Sunlight */}
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/70 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-700 text-xs font-bold uppercase tracking-wider">
              <Sun className="w-4 h-4" />
              <span>Sunlight</span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-stone-800">{diagnosis.careGuide.sunlight}</p>
          </div>

          {/* Watering */}
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/70 space-y-1.5">
            <div className="flex items-center gap-2 text-blue-700 text-xs font-bold uppercase tracking-wider">
              <Droplet className="w-4 h-4" />
              <span>Watering</span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-stone-800">{diagnosis.careGuide.watering}</p>
          </div>

          {/* Soil */}
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/70 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-900 text-xs font-bold uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>Soil & Drainage</span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-stone-800">{diagnosis.careGuide.soil}</p>
          </div>

          {/* Humidity */}
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/70 space-y-1.5">
            <div className="flex items-center gap-2 text-teal-700 text-xs font-bold uppercase tracking-wider">
              <Wind className="w-4 h-4" />
              <span>Humidity</span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-stone-800">{diagnosis.careGuide.humidity}</p>
          </div>

          {/* Temperature */}
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/70 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-700 text-xs font-bold uppercase tracking-wider">
              <Thermometer className="w-4 h-4" />
              <span>Temperature</span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-stone-800">{diagnosis.careGuide.temperature}</p>
          </div>

          {/* Fertilizer */}
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/70 space-y-1.5">
            <div className="flex items-center gap-2 text-purple-700 text-xs font-bold uppercase tracking-wider">
              <FlaskConical className="w-4 h-4" />
              <span>Fertilizer</span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-stone-800">{diagnosis.careGuide.fertilizer}</p>
          </div>
        </div>
      </div>

      {/* Bottom Floating Navigation */}
      <div className="pt-4 pb-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={onReset}
          className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition-all cursor-pointer"
        >
          <Leaf className="w-5 h-5" />
          <span>Diagnose Another Plant 🌱</span>
        </button>
      </div>
    </div>
  );
};
