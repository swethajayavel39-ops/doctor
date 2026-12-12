import React, { useState, useRef } from 'react';
import { 
  Upload, 
  Camera, 
  Leaf, 
  Sparkles, 
  X, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  ShieldAlert,
  HelpCircle
} from 'lucide-react';
import { SAMPLE_PLANTS } from '../data/samplePlants';
import { SamplePlant } from '../types';

interface UploadSectionProps {
  onAnalyze: (imageBase64: string, mimeType: string, plantHint?: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export const UploadSection: React.FC<UploadSectionProps> = ({
  onAnalyze,
  isLoading,
  error,
}) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [plantHint, setPlantHint] = useState<string>('');
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<number>(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  // Cycle loading messages during analysis
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % 4);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const loadingMessages = [
    'Scanning leaves, stems, and pigmentation...',
    'Identifying botanical species and health patterns...',
    'Checking for fungal, bacterial, pest, or nutrient distress...',
    'Synthesizing actionable treatments & care guidelines...'
  ];

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (JPEG, PNG, WEBP).');
      return;
    }

    setMimeType(file.type);
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setSelectedImage(result);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleSelectSample = async (sample: SamplePlant) => {
    try {
      // Fetch image and convert to base64
      const response = await fetch(sample.imageUrl);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64data = reader.result as string;
        setSelectedImage(base64data);
        setMimeType(blob.type || 'image/jpeg');
        setPlantHint(sample.title);
      };
      reader.readAsDataURL(blob);
    } catch (err) {
      console.error('Error loading sample image:', err);
      // Direct assignment fallback
      setSelectedImage(sample.imageUrl);
      setPlantHint(sample.title);
    }
  };

  const handleStartAnalysis = () => {
    if (!selectedImage) return;
    onAnalyze(selectedImage, mimeType, plantHint);
  };

  const clearImage = () => {
    setSelectedImage(null);
    setPlantHint('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Hero Welcome Box */}
      <div className="text-center space-y-3 pt-4 sm:pt-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold">
          <Leaf className="w-4 h-4 text-emerald-600" />
          <span>Smart AI Botanical Diagnostics</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight">
          How is your plant feeling today?
        </h1>
        <p className="text-stone-600 text-base sm:text-lg max-w-2xl mx-auto">
          Upload or take a photo of any leaf, stem, or plant. We'll identify the disease, analyze health, and provide step-by-step treatment and care tips.
        </p>
      </div>

      {/* Error Banner if any */}
      {error && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-amber-900">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold">Analysis Notice</p>
            <p className="text-amber-800 mt-0.5">{error}</p>
          </div>
        </div>
      )}

      {/* Main Upload Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xl shadow-stone-200/40">
        {!selectedImage ? (
          <div>
            {/* Hidden native inputs */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleFileChange}
            />

            {/* Drag & Drop Area */}
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center transition-all duration-200 flex flex-col items-center justify-center cursor-pointer ${
                isDragging
                  ? 'border-emerald-500 bg-emerald-50/60 scale-[0.99]'
                  : 'border-stone-300 hover:border-emerald-500 bg-stone-50/50 hover:bg-emerald-50/20'
              }`}
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="w-20 h-20 rounded-2xl bg-emerald-100/70 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-4 shadow-sm">
                <Upload className="w-10 h-10 stroke-[1.8]" />
              </div>

              <h3 className="text-xl font-bold text-stone-900">
                Upload plant photo
              </h3>
              <p className="text-sm text-stone-500 mt-1 max-w-sm">
                Drag and drop your photo here, or browse files from your device (JPG, PNG, WebP)
              </p>

              {/* Action Buttons: Browse & Camera */}
              <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
                <button
                  type="button"
                  id="btn-browse-photos"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-semibold text-sm flex items-center gap-2 shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Choose Photo</span>
                </button>

                <button
                  type="button"
                  id="btn-take-photo"
                  onClick={(e) => {
                    e.stopPropagation();
                    cameraInputRef.current?.click();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-white hover:bg-stone-100 active:scale-95 text-stone-800 font-semibold text-sm border border-stone-300 flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <Camera className="w-4 h-4 text-emerald-600" />
                  <span>Take Photo</span>
                </button>
              </div>

              <div className="mt-4 flex items-center gap-4 text-xs text-stone-400">
                <span>✓ Clear leaf close-ups</span>
                <span>✓ Good lighting</span>
                <span>✓ Both healthy & diseased parts</span>
              </div>
            </div>

            {/* Quick Sample Selector */}
            <div className="mt-8 pt-6 border-t border-stone-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Or test with sample plant photos
                </span>
                <span className="text-xs text-emerald-600 font-medium">Click to test instant diagnosis</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SAMPLE_PLANTS.map((sample) => (
                  <button
                    key={sample.id}
                    id={`sample-plant-${sample.id}`}
                    type="button"
                    onClick={() => handleSelectSample(sample)}
                    className="group relative rounded-xl overflow-hidden border border-stone-200 text-left hover:border-emerald-500 hover:ring-2 hover:ring-emerald-500/20 transition-all cursor-pointer bg-white"
                  >
                    <div className="aspect-4/3 w-full bg-stone-100 overflow-hidden">
                      <img
                        src={sample.imageUrl}
                        alt={sample.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        crossOrigin="anonymous"
                      />
                    </div>
                    <div className="p-2.5">
                      <p className="text-xs font-bold text-stone-900 truncate group-hover:text-emerald-700">
                        {sample.title}
                      </p>
                      <p className="text-[11px] text-stone-500 truncate">
                        {sample.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Preview and Analyze State */
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              {/* Photo Preview Card */}
              <div className="relative w-full md:w-1/2 aspect-4/3 rounded-2xl overflow-hidden border-2 border-stone-200 bg-stone-100 shadow-inner">
                <img
                  src={selectedImage}
                  alt="Selected plant"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  id="btn-remove-photo"
                  onClick={clearImage}
                  disabled={isLoading}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-stone-900/70 hover:bg-stone-900 text-white flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
                  title="Remove image"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-3 left-3 bg-stone-900/75 backdrop-blur-xs text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Photo Ready</span>
                </div>
              </div>

              {/* Options & Action */}
              <div className="w-full md:w-1/2 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-stone-900">
                    Ready to Diagnose
                  </h3>
                  <p className="text-sm text-stone-600 mt-1">
                    Our AI Plant Doctor will inspect every leaf symptom and identify pathogens or deficiencies.
                  </p>
                </div>

                <div>
                  <label htmlFor="plant-hint-input" className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                    Plant species or nickname (Optional)
                  </label>
                  <input
                    id="plant-hint-input"
                    type="text"
                    value={plantHint}
                    onChange={(e) => setPlantHint(e.target.value)}
                    disabled={isLoading}
                    placeholder="e.g. Tomato, Monstera, Rose, Pothos..."
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 transition-all bg-stone-50"
                  />
                  <span className="text-[11px] text-stone-400 mt-1 block">
                    Leave blank if you're not sure — our AI will identify the species for you!
                  </span>
                </div>

                {/* Big Easy-to-use Analyze Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    id="btn-analyze-plant"
                    onClick={handleStartAnalysis}
                    disabled={isLoading}
                    className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-bold text-base sm:text-lg flex items-center justify-center gap-3 shadow-lg shadow-emerald-600/30 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Analyzing Plant Health...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5 text-emerald-200" />
                        <span>Analyze Plant Health 🌱</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs text-stone-500 pt-1">
                  <button
                    type="button"
                    onClick={clearImage}
                    disabled={isLoading}
                    className="text-stone-500 hover:text-stone-800 underline cursor-pointer disabled:opacity-50"
                  >
                    Choose a different photo
                  </button>
                  <span className="flex items-center gap-1 text-emerald-700">
                    <ShieldAlert className="w-3.5 h-3.5" /> Instant & confidential
                  </span>
                </div>
              </div>
            </div>

            {/* Loading Indicator with Step Sequence */}
            {isLoading && (
              <div className="p-6 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-center space-y-3 animate-pulse">
                <div className="w-12 h-12 mx-auto rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md">
                  <Leaf className="w-6 h-6 animate-bounce" />
                </div>
                <h4 className="text-base font-bold text-emerald-950">
                  Diagnosing Plant Health
                </h4>
                <p className="text-sm text-emerald-800 font-medium">
                  {loadingMessages[loadingStep]}
                </p>
                <div className="w-48 mx-auto bg-emerald-200 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-emerald-600 h-full transition-all duration-500"
                    style={{ width: `${(loadingStep + 1) * 25}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3 Simple Steps Feature Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
        <div className="p-5 rounded-2xl bg-white border border-stone-200/80 flex items-start gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold shrink-0">
            1
          </div>
          <div>
            <h4 className="font-bold text-stone-900 text-sm">Snap or Upload Photo</h4>
            <p className="text-xs text-stone-500 mt-1">Take a clear photo of the leaf or problem area from your phone or desktop.</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-stone-200/80 flex items-start gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold shrink-0">
            2
          </div>
          <div>
            <h4 className="font-bold text-stone-900 text-sm">AI Disease Diagnosis</h4>
            <p className="text-xs text-stone-500 mt-1">Detect diseases, pests, fungal infections, or watering/soil imbalances in seconds.</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-stone-200/80 flex items-start gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold shrink-0">
            3
          </div>
          <div>
            <h4 className="font-bold text-stone-900 text-sm">Treatment & Care Guide</h4>
            <p className="text-xs text-stone-500 mt-1">Get immediate remedies, organic solutions, prevention habits, and complete care specs.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
