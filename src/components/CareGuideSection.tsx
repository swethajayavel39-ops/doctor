import React, { useState } from 'react';
import { CARE_GUIDES } from '../data/careGuides';
import { PlantCareGuideItem } from '../types';
import { 
  Search, 
  Sun, 
  Droplet, 
  Layers, 
  Wind, 
  Thermometer, 
  Sparkles, 
  ChevronRight, 
  X, 
  AlertCircle,
  Lightbulb,
  BookOpen
} from 'lucide-react';

export const CareGuideSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalPlant, setActiveModalPlant] = useState<PlantCareGuideItem | null>(null);

  // Custom AI Search State
  const [customPlantQuery, setCustomPlantQuery] = useState('');
  const [isSearchingAI, setIsSearchingAI] = useState(false);
  const [aiGeneratedGuide, setAiGeneratedGuide] = useState<PlantCareGuideItem | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const categories = ['All', 'Indoor', 'Outdoor', 'Succulents', 'Vegetables', 'Flowering'];

  const filteredGuides = CARE_GUIDES.filter((plant) => {
    const matchesSearch = 
      plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plant.botanicalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plant.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || plant.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPlantQuery.trim()) return;

    setIsSearchingAI(true);
    setAiError(null);

    try {
      const res = await fetch('/api/custom-care-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plantQuery: customPlantQuery.trim() })
      });

      if (!res.ok) throw new Error('Failed to generate plant care guide.');
      const data = await res.json();

      const newGuide: PlantCareGuideItem = {
        id: 'custom-' + Date.now(),
        name: data.plantName || customPlantQuery,
        botanicalName: data.scientificName || 'Botanical Cultivar',
        category: (data.category as any) || 'Indoor',
        difficulty: (data.difficulty as any) || 'Moderate',
        description: data.description || 'Custom generated plant care guide.',
        photoUrl: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80',
        light: data.light,
        water: data.water,
        humidity: data.humidity,
        soil: data.soil,
        temperature: data.temperature,
        commonProblems: data.commonProblems || [],
        proTips: data.proTips || []
      };

      setAiGeneratedGuide(newGuide);
      setActiveModalPlant(newGuide);
      setCustomPlantQuery('');
    } catch (err: any) {
      setAiError(err.message || 'Could not fetch care guide.');
    } finally {
      setIsSearchingAI(false);
    }
  };

  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Moderate':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Challenging':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-stone-100 text-stone-700 border-stone-200';
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-2 pt-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Botanical Care Library</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
          Plant Care Guides & Wisdom
        </h2>
        <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto">
          Explore comprehensive guides for sunlight, watering frequency, soil, and remedies for common household and garden plants.
        </p>
      </div>

      {/* AI Custom Search Bar */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-200/80 shadow-md shadow-emerald-500/5">
        <form onSubmit={handleAskAI} className="space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-bold text-stone-800 uppercase tracking-wider">
              Need care advice for any specific plant?
            </span>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={customPlantQuery}
                onChange={(e) => setCustomPlantQuery(e.target.value)}
                placeholder="Ask about any plant (e.g. 'Calathea Orbifolia', 'Meyer Lemon Tree', 'Bonsai')"
                className="w-full px-4 py-3 rounded-xl border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all bg-stone-50"
              />
            </div>
            <button
              type="submit"
              disabled={isSearchingAI || !customPlantQuery.trim()}
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50"
            >
              {isSearchingAI ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Consulting Doctor...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Care Guide</span>
                </>
              )}
            </button>
          </div>
          {aiError && (
            <p className="text-xs text-rose-600 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5" /> {aiError}
            </p>
          )}
        </form>
      </div>

      {/* Directory Search & Filter Controls */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search library..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all bg-white"
            />
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white hover:bg-stone-100 text-stone-600 border border-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Plant Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGuides.map((plant) => (
            <div
              key={plant.id}
              onClick={() => setActiveModalPlant(plant)}
              className="group bg-white rounded-2xl overflow-hidden border border-stone-200/90 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-200 flex flex-col cursor-pointer"
            >
              <div className="relative aspect-16/10 w-full bg-stone-100 overflow-hidden">
                <img
                  src={plant.photoUrl}
                  alt={plant.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-white/90 backdrop-blur-xs text-stone-800 shadow-xs">
                    {plant.category}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${getDifficultyBadge(plant.difficulty)}`}>
                    {plant.difficulty}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-bold text-stone-900 text-base group-hover:text-emerald-700 transition-colors">
                    {plant.name}
                  </h3>
                  <p className="text-xs text-stone-400 italic">
                    {plant.botanicalName}
                  </p>
                  <p className="text-xs text-stone-600 mt-2 line-clamp-2 leading-relaxed">
                    {plant.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-amber-600" title="Sunlight">
                      <Sun className="w-3.5 h-3.5" /> Light
                    </span>
                    <span className="flex items-center gap-1 text-blue-600" title="Watering">
                      <Droplet className="w-3.5 h-3.5" /> Water
                    </span>
                  </div>
                  <span className="text-emerald-600 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                    Details <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredGuides.length === 0 && (
          <div className="text-center py-12 bg-white rounded-3xl border border-stone-200 p-8 space-y-2">
            <p className="font-bold text-stone-700">No matching plants in pre-loaded library</p>
            <p className="text-xs text-stone-500">
              Use the "Generate Care Guide" box above to search any plant worldwide via our AI Doctor!
            </p>
          </div>
        )}
      </div>

      {/* Modal for Plant Detail */}
      {activeModalPlant && (
        <div 
          className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setActiveModalPlant(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-stone-200 shadow-2xl p-6 sm:p-8 space-y-6 animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {activeModalPlant.category}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getDifficultyBadge(activeModalPlant.difficulty)}`}>
                    Care: {activeModalPlant.difficulty}
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-stone-900">
                  {activeModalPlant.name}
                </h3>
                <p className="text-sm text-stone-500 italic">
                  Botanical: {activeModalPlant.botanicalName}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalPlant(null)}
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-stone-700 leading-relaxed bg-stone-50 p-3.5 rounded-2xl border border-stone-100">
              {activeModalPlant.description}
            </p>

            {/* Care Specs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-3.5 rounded-2xl border border-stone-200/80 space-y-1">
                <div className="flex items-center gap-2 text-amber-700 text-xs font-bold uppercase tracking-wider">
                  <Sun className="w-4 h-4" /> Light Requirements
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">{activeModalPlant.light}</p>
              </div>

              <div className="p-3.5 rounded-2xl border border-stone-200/80 space-y-1">
                <div className="flex items-center gap-2 text-blue-700 text-xs font-bold uppercase tracking-wider">
                  <Droplet className="w-4 h-4" /> Watering Schedule
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">{activeModalPlant.water}</p>
              </div>

              <div className="p-3.5 rounded-2xl border border-stone-200/80 space-y-1">
                <div className="flex items-center gap-2 text-teal-700 text-xs font-bold uppercase tracking-wider">
                  <Wind className="w-4 h-4" /> Humidity & Air
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">{activeModalPlant.humidity}</p>
              </div>

              <div className="p-3.5 rounded-2xl border border-stone-200/80 space-y-1">
                <div className="flex items-center gap-2 text-amber-900 text-xs font-bold uppercase tracking-wider">
                  <Layers className="w-4 h-4" /> Potting Soil
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">{activeModalPlant.soil}</p>
              </div>
            </div>

            {/* Common Problems & Solutions */}
            {activeModalPlant.commonProblems && activeModalPlant.commonProblems.length > 0 && (
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  <span>Common Troubleshooting & Fixes</span>
                </h4>
                <div className="space-y-2">
                  {activeModalPlant.commonProblems.map((prob, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-amber-50/50 border border-amber-200/60 text-xs space-y-1">
                      <p className="font-bold text-amber-950">⚠️ {prob.problem}</p>
                      <p className="text-stone-700 pl-4">💡 {prob.solution}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pro Tips */}
            {activeModalPlant.proTips && activeModalPlant.proTips.length > 0 && (
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-emerald-600" />
                  <span>Pro Tips from the Plant Doctor</span>
                </h4>
                <ul className="space-y-2">
                  {activeModalPlant.proTips.map((tip, idx) => (
                    <li key={idx} className="text-xs text-stone-700 flex items-start gap-2 bg-emerald-50/40 p-2.5 rounded-xl border border-emerald-100">
                      <span className="text-emerald-600 font-bold">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-3">
              <button
                type="button"
                onClick={() => setActiveModalPlant(null)}
                className="w-full py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-semibold text-sm transition-all cursor-pointer"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
