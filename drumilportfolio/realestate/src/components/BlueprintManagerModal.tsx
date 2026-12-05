import React, { useState } from 'react';
import { useProjectStore } from '../store/useProjectStore';
import { Download, Upload, RotateCcw, X, CheckCircle2, AlertTriangle, FileCode, Copy } from 'lucide-react';

interface BlueprintManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BlueprintManagerModal: React.FC<BlueprintManagerModalProps> = ({ isOpen, onClose }) => {
  const { exportBlueprint, importBlueprint, resetToDefaultBlueprint } = useProjectStore();
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    const jsonStr = exportBlueprint();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Aura_Elegance_Vadodara_Blueprint_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyClipboard = () => {
    const jsonStr = exportBlueprint();
    navigator.clipboard.writeText(jsonStr);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = importBlueprint(content);
      if (success) {
        setImportStatus('success');
        setTimeout(() => {
          setImportStatus('idle');
          onClose();
        }, 1200);
      } else {
        setImportStatus('error');
        setErrorMessage('Invalid blueprint format. Please ensure valid JSON structure.');
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (window.confirm('Reset all plot boundaries, prices, and layouts back to original Vadodara master blueprint?')) {
      resetToDefaultBlueprint();
      setImportStatus('success');
      setTimeout(() => {
        setImportStatus('idle');
        onClose();
      }, 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 text-slate-800">
      <div className="relative w-full max-w-xl bg-white border border-amber-300 rounded-2xl p-6 flex flex-col gap-5 shadow-2xl animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-400 text-amber-800">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-slate-900 text-lg">
                Blueprint Management & Presets
              </h3>
              <p className="text-xs text-slate-500">
                Export, Import, and Synchronize Custom Site Blueprints
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:text-slate-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Alerts */}
        {importStatus === 'success' && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Blueprint successfully loaded and synchronized!</span>
          </div>
        )}

        {importStatus === 'error' && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 text-xs flex items-center gap-2 font-medium">
            <AlertTriangle className="w-4 h-4 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Actions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          
          {/* Export Card */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3 shadow-xs">
            <div>
              <div className="flex items-center gap-1.5 font-bold text-slate-900 text-sm mb-1">
                <Download className="w-4 h-4 text-amber-700" />
                <span>Export Configuration</span>
              </div>
              <p className="text-slate-500 text-[11px] leading-relaxed font-medium">
                Download current site geometry, plot dimensions, status, and hotspots as JSON file.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleDownload}
                className="flex-1 py-2 rounded-lg bg-amber-600 text-white font-bold hover:bg-amber-700 transition-all text-center shadow-xs"
              >
                Download .JSON
              </button>
              <button
                onClick={handleCopyClipboard}
                title="Copy JSON to clipboard"
                className="px-2.5 py-2 rounded-lg bg-white text-slate-700 hover:text-slate-900 border border-slate-300 shadow-xs"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Import Card */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3 shadow-xs">
            <div>
              <div className="flex items-center gap-1.5 font-bold text-slate-900 text-sm mb-1">
                <Upload className="w-4 h-4 text-sky-700" />
                <span>Import Blueprint</span>
              </div>
              <p className="text-slate-500 text-[11px] leading-relaxed font-medium">
                Load external blueprint JSON to update site geometries and prices dynamically.
              </p>
            </div>

            <label className="w-full py-2 rounded-lg bg-white hover:bg-slate-100 text-sky-800 font-bold text-center cursor-pointer border border-sky-300 shadow-xs block">
              <span>Select .JSON File</span>
              <input
                type="file"
                accept=".json,application/json"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

        </div>

        {/* Reset Template Option */}
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 font-bold text-rose-800 text-xs">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to Default Vadodara Blueprint</span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Clears local changes and restores authentic 24-plot master layout.
            </p>
          </div>

          <button
            onClick={handleReset}
            className="px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shrink-0 shadow-xs"
          >
            Reset Template
          </button>
        </div>

      </div>
    </div>
  );
};
