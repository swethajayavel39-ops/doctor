import React, { useState } from 'react';
import { HistoryItem, DiagnosisResult } from '../types';
import { 
  Clock, 
  Trash2, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  Bug, 
  FlaskConical, 
  Leaf, 
  Calendar,
  Filter,
  Download,
  Sprout
} from 'lucide-react';

interface HistorySectionProps {
  history: HistoryItem[];
  onSelectHistoryItem: (item: DiagnosisResult) => void;
  onDeleteItem: (id: string) => void;
  onClearHistory: () => void;
  onNavigateToScan: () => void;
}

export const HistorySection: React.FC<HistorySectionProps> = ({
  history,
  onSelectHistoryItem,
  onDeleteItem,
  onClearHistory,
  onNavigateToScan,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('All');

  const filteredHistory = history.filter((item) => {
    if (filterStatus === 'All') return true;
    return item.healthStatus === filterStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Healthy':
        return {
          bg: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />,
        };
      case 'Attention Needed':
        return {
          bg: 'bg-amber-100 text-amber-900 border-amber-300',
          icon: <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />,
        };
      case 'Diseased':
        return {
          bg: 'bg-rose-100 text-rose-900 border-rose-300',
          icon: <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />,
        };
      case 'Pest Infestation':
        return {
          bg: 'bg-orange-100 text-orange-900 border-orange-300',
          icon: <Bug className="w-3.5 h-3.5 text-orange-600" />,
        };
      case 'Nutrient Deficiency':
        return {
          bg: 'bg-purple-100 text-purple-900 border-purple-300',
          icon: <FlaskConical className="w-3.5 h-3.5 text-purple-600" />,
        };
      default:
        return {
          bg: 'bg-stone-100 text-stone-800 border-stone-300',
          icon: <Leaf className="w-3.5 h-3.5 text-stone-600" />,
        };
    }
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(history, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `plant_doctor_history_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold mb-1">
            <Clock className="w-3.5 h-3.5" />
            <span>Diagnosis Log</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
            Scan History & Health Records
          </h2>
          <p className="text-stone-500 text-xs sm:text-sm">
            Saved plant pathology checks and treatment records.
          </p>
        </div>

        {history.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportJSON}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-stone-700 text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (confirm('Are you sure you want to clear your entire plant scan history?')) {
                  onClearHistory();
                }
              }}
              className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          </div>
        )}
      </div>

      {/* Filter Tabs */}
      {history.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {['All', 'Healthy', 'Diseased', 'Attention Needed', 'Pest Infestation'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                filterStatus === status
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white hover:bg-stone-100 text-stone-600 border border-stone-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      )}

      {/* History Items List */}
      {filteredHistory.length > 0 ? (
        <div className="space-y-3">
          {filteredHistory.map((item) => {
            const badge = getStatusBadge(item.healthStatus);
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/90 shadow-sm hover:border-emerald-400 hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div 
                  className="flex items-start sm:items-center gap-4 flex-1 cursor-pointer"
                  onClick={() => onSelectHistoryItem(item.fullDiagnosis)}
                >
                  {/* Image */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-stone-100 border border-stone-200 shrink-0">
                    <img
                      src={item.imageUrl}
                      alt={item.plantName}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badge.bg}`}>
                        {badge.icon}
                        <span>{item.healthStatus}</span>
                      </span>
                      <span className="text-[11px] text-stone-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(item.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>

                    <h4 className="font-bold text-stone-900 text-base hover:text-emerald-700 transition-colors">
                      {item.plantName}
                    </h4>

                    <p className="text-xs text-stone-600 line-clamp-1 font-medium">
                      Condition: <span className="text-stone-800 font-semibold">{item.diseaseName}</span>
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                  <button
                    type="button"
                    onClick={() => onSelectHistoryItem(item.fullDiagnosis)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>View Report</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteItem(item.id)}
                    className="p-2 rounded-xl hover:bg-rose-50 text-stone-400 hover:text-rose-600 transition-colors cursor-pointer"
                    title="Delete record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : history.length > 0 ? (
        <div className="text-center py-12 bg-white rounded-3xl border border-stone-200 p-8">
          <p className="text-stone-700 font-bold">No scans with status "{filterStatus}"</p>
          <button
            onClick={() => setFilterStatus('All')}
            className="mt-2 text-xs text-emerald-600 font-semibold underline cursor-pointer"
          >
            Show all scans
          </button>
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16 px-6 bg-white rounded-3xl border border-dashed border-stone-300 space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
            <Sprout className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-stone-900">No plant records yet</h3>
            <p className="text-xs sm:text-sm text-stone-500 max-w-sm mx-auto">
              Scan a plant leaf or foliage to diagnose diseases and start saving your botanical health history.
            </p>
          </div>
          <button
            type="button"
            onClick={onNavigateToScan}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-md shadow-emerald-600/20 transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <Leaf className="w-4 h-4" />
            <span>Scan Your First Plant 🌱</span>
          </button>
        </div>
      )}
    </div>
  );
};
