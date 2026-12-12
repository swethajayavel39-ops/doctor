import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { UploadSection } from './components/UploadSection';
import { DiagnosisResultView } from './components/DiagnosisResultView';
import { CareGuideSection } from './components/CareGuideSection';
import { HistorySection } from './components/HistorySection';
import { DiagnosisResult, HistoryItem } from './types';
import { Sprout, Heart, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

const STORAGE_KEY = 'plant_doctor_history_v1';

// Initial sample history items so first-time users can see how History works
const INITIAL_HISTORY: HistoryItem[] = [
  {
    id: 'hist-monstera-sample',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80',
    plantName: 'Swiss Cheese Plant (Monstera)',
    scientificName: 'Monstera deliciosa',
    healthStatus: 'Healthy',
    diseaseName: 'None (Plant is Healthy & Vibrant)',
    severity: 'None',
    summary: 'Glossy, vibrant green foliage with healthy natural fenestrations and sturdy stems.',
    fullDiagnosis: {
      id: 'diag-monstera-sample',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      imageUrl: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80',
      isPlant: true,
      plantName: 'Swiss Cheese Plant (Monstera)',
      scientificName: 'Monstera deliciosa',
      healthStatus: 'Healthy',
      diseaseName: 'None (Plant is Healthy & Vibrant)',
      severity: 'None',
      confidenceScore: 96,
      summary: 'Great news! Your plant shows glossy, deep green foliage with sturdy petioles and healthy natural fenestrations. No significant signs of disease or pests.',
      symptoms: [
        'Vibrant emerald green pigmentation across leaf blades',
        'Sturdy, upright stem and petiole structure',
        'No visible pest webbing, discoloration, or fungal lesions'
      ],
      causes: [
        'Optimal balance of indirect lighting and consistent watering',
        'Good soil aeration and well-draining container'
      ],
      treatments: [
        'No corrective treatment needed! Continue your current attentive care routine.',
        'Gently wipe leaves with a damp microfiber cloth monthly to clear dust and boost light absorption.'
      ],
      naturalRemedies: [
        'Occasional misting with distilled water to maintain ambient humidity.',
        'Natural neem leaf shine once every two months for pest deterrence.'
      ],
      preventionTips: [
        'Allow the top 2-3 inches of potting mix to dry out before watering again.',
        'Keep away from direct cold AC vents or dry heating radiators.',
        'Provide a moss pole or trellis support as aerial roots develop.'
      ],
      careGuide: {
        sunlight: 'Bright, indirect filtered sunlight; avoid harsh midday scorch',
        watering: 'Water every 1-2 weeks when top 2-3 inches of soil feel dry',
        soil: 'Peat-based chunky aroid mix with perlite, orchid bark, and worm castings',
        humidity: 'Ideal 60%+ humidity (tolerates typical indoor 40-50%)',
        temperature: 'Warm indoor climate: 65°F to 85°F (18°C - 29°C)',
        fertilizer: 'Diluted balanced liquid houseplant food once a month during spring & summer'
      }
    }
  },
  {
    id: 'hist-tomato-sample',
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=600&q=80',
    plantName: 'Tomato Plant',
    scientificName: 'Solanum lycopersicum',
    healthStatus: 'Diseased',
    diseaseName: 'Early Blight (Alternaria solani)',
    severity: 'Medium',
    summary: 'Concentric target-like brown spots on lower leaves with yellow halo chlorosis.',
    fullDiagnosis: {
      id: 'diag-tomato-sample',
      createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
      imageUrl: 'https://images.unsplash.com/photo-1592417817098-8f3d6910985b?auto=format&fit=crop&w=600&q=80',
      isPlant: true,
      plantName: 'Tomato Plant',
      scientificName: 'Solanum lycopersicum',
      healthStatus: 'Diseased',
      diseaseName: 'Early Blight (Alternaria solani)',
      severity: 'Medium',
      confidenceScore: 93,
      summary: 'Your tomato plant shows characteristic concentric target-like brown lesions with yellow chlorotic halos, typical of early blight fungal infection.',
      symptoms: [
        'Dark brown spots with concentric rings on lower leaves',
        'Yellowing halo surrounding older leaf lesions',
        'Premature drop of infected foliage'
      ],
      causes: [
        'Alternaria fungal spores overwintering in soil debris',
        'Water splashing onto lower leaves during irrigation',
        'Extended periods of warm, humid, and wet foliage'
      ],
      treatments: [
        'Prune and discard infected lower leaves with sanitized shears (do not compost).',
        'Apply organic copper fungicide spray thoroughly under and over leaves.',
        'Mulch heavily around the stem base with clean straw.'
      ],
      naturalRemedies: [
        'Baking soda spray (1 tbsp baking soda + 1 tsp horticultural oil in 1 gallon water).',
        'Neem oil spray applied in early morning or evening.'
      ],
      preventionTips: [
        'Always water at the base of the plant using drip or soaker hoses, keeping leaves dry.',
        'Rotate solanaceous crops on a 3-year cycle.',
        'Stake or cage plants upright away from wet ground.'
      ],
      careGuide: {
        sunlight: 'Full sun (6-8+ hours direct sunlight daily)',
        watering: 'Consistent deep watering (1-2 inches/week); avoid wet foliage',
        soil: 'Rich, well-draining loam enriched with compost, pH 6.2 - 6.8',
        humidity: 'Moderate humidity (50-70%); avoid damp stagnant air',
        temperature: 'Warm daytime (70°F - 85°F), nighttime (60°F - 68°F)',
        fertilizer: 'Balanced fertilizer early, switching to low-nitrogen, high-phosphorus when fruiting'
      }
    }
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'diagnose' | 'care-guide' | 'history'>('diagnose');
  const [currentDiagnosis, setCurrentDiagnosis] = useState<DiagnosisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load history from localStorage
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to load history from localStorage:', e);
    }
    return INITIAL_HISTORY;
  });

  // Sync history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (e) {
      console.warn('Failed to save history to localStorage:', e);
    }
  }, [history]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleAnalyzePlant = async (imageBase64: string, mimeType: string, plantHint?: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze-plant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          plantHint,
        }),
      });

      if (!response.ok) {
        throw new Error('Plant analysis request failed. Please check your network and try again.');
      }

      const result = await response.json();

      const newDiagnosis: DiagnosisResult = {
        id: 'diag-' + Date.now(),
        createdAt: new Date().toISOString(),
        imageUrl: imageBase64,
        isPlant: result.isPlant ?? true,
        plantName: result.plantName || 'Unknown Plant',
        scientificName: result.scientificName || 'Botanical Species',
        healthStatus: result.healthStatus || 'Attention Needed',
        diseaseName: result.diseaseName || 'Unspecified Condition',
        severity: result.severity || 'Medium',
        confidenceScore: result.confidenceScore || 90,
        summary: result.summary || 'Diagnosis completed.',
        symptoms: result.symptoms || ['Symptoms evaluated by visual model.'],
        causes: result.causes || ['Environmental or pathogen factors.'],
        treatments: result.treatments || ['Monitor and adjust care.'],
        naturalRemedies: result.naturalRemedies || ['Neem oil or gentle moisture balance.'],
        preventionTips: result.preventionTips || ['Maintain balanced watering and light.'],
        careGuide: result.careGuide || {
          sunlight: 'Bright indirect light',
          watering: 'Water when topsoil dries',
          soil: 'Well-draining potting mix',
          humidity: 'Average room humidity (50%)',
          temperature: '65°F - 80°F',
          fertilizer: 'Balanced liquid plant food monthly in spring',
        },
      };

      setCurrentDiagnosis(newDiagnosis);

      // Auto-save to history
      saveToHistory(newDiagnosis, false);

      showToast('Diagnosis completed successfully! 🌱');
    } catch (err: any) {
      console.error('Analysis error:', err);
      setError(err.message || 'An error occurred during plant diagnosis. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const saveToHistory = (diagnosis: DiagnosisResult, displayToast = true) => {
    const historyItem: HistoryItem = {
      id: diagnosis.id,
      createdAt: diagnosis.createdAt,
      imageUrl: diagnosis.imageUrl || '',
      plantName: diagnosis.plantName,
      scientificName: diagnosis.scientificName,
      healthStatus: diagnosis.healthStatus,
      diseaseName: diagnosis.diseaseName,
      severity: diagnosis.severity,
      summary: diagnosis.summary,
      fullDiagnosis: diagnosis,
    };

    setHistory((prev) => {
      // Check if already exists
      const existingIdx = prev.findIndex((item) => item.id === historyItem.id);
      if (existingIdx !== -1) {
        return prev;
      }
      return [historyItem, ...prev];
    });

    if (displayToast) {
      showToast('Diagnosis report saved to History! 📁');
    }
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
    showToast('Record deleted from history');
  };

  const handleClearHistory = () => {
    setHistory([]);
    showToast('History cleared');
  };

  const handleSelectHistoryItem = (item: DiagnosisResult) => {
    setCurrentDiagnosis(item);
    setActiveTab('diagnose');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetToNewScan = () => {
    setCurrentDiagnosis(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        historyCount={history.length}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-stone-900/90 text-white backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-sm font-medium border border-stone-700 animate-slide-up">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Tab 1: Diagnose & Results */}
        {activeTab === 'diagnose' && (
          <div>
            {currentDiagnosis ? (
              <DiagnosisResultView
                diagnosis={currentDiagnosis}
                onReset={resetToNewScan}
                onSaveToHistory={saveToHistory}
                isSaved={history.some((h) => h.id === currentDiagnosis.id)}
              />
            ) : (
              <UploadSection
                onAnalyze={handleAnalyzePlant}
                isLoading={isLoading}
                error={error}
              />
            )}
          </div>
        )}

        {/* Tab 2: Care Guide */}
        {activeTab === 'care-guide' && <CareGuideSection />}

        {/* Tab 3: History */}
        {activeTab === 'history' && (
          <HistorySection
            history={history}
            onSelectHistoryItem={handleSelectHistoryItem}
            onDeleteItem={handleDeleteHistoryItem}
            onClearHistory={handleClearHistory}
            onNavigateToScan={() => {
              setCurrentDiagnosis(null);
              setActiveTab('diagnose');
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-stone-200 bg-white py-8 px-4 sm:px-6 text-stone-500 text-xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold">
              <Sprout className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-stone-800 text-sm">Plant Doctor 🌱</span>
            <span className="text-stone-400">|</span>
            <span>Intelligent Botanical Diagnostic Companion</span>
          </div>

          <p className="text-center sm:text-right text-stone-400 max-w-md">
            Educational plant pathology tool. For large-scale agricultural operations or rare specimen conservation, verify with certified local arborists or university agricultural extensions.
          </p>
        </div>
      </footer>
    </div>
  );
}
