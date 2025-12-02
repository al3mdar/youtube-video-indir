import React, { useEffect, useState } from 'react';
import { Download, CheckCircle, Loader2 } from 'lucide-react';
import { DownloadFormat } from '../types';

interface ProcessingStatusProps {
  isProcessing: boolean;
  isComplete: boolean;
  format: DownloadFormat;
  onDownloadAction: () => void;
}

export const ProcessingStatus: React.FC<ProcessingStatusProps> = ({ isProcessing, isComplete, format, onDownloadAction }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isProcessing) {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          // Simulate variable speed progress
          return prev + Math.random() * 15;
        });
      }, 300);
      return () => clearInterval(interval);
    }
  }, [isProcessing]);

  if (!isProcessing && !isComplete) return null;

  return (
    <div className="mt-8 space-y-4">
      <div className="flex justify-between text-sm font-medium mb-1">
        <span className={isComplete ? "text-green-400" : "text-brand-400"}>
          {isComplete ? "Dönüştürme Tamamlandı" : `${format.toUpperCase()} formatına dönüştürülüyor...`}
        </span>
        <span className="text-slate-400">{Math.min(100, Math.floor(progress))}%</span>
      </div>

      <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
        <div 
          className={`h-full transition-all duration-300 ease-out ${isComplete ? 'bg-green-500' : 'bg-brand-500'}`}
          style={{ width: `${Math.min(100, progress)}%` }}
        />
      </div>

      {isComplete && (
        <button
          onClick={onDownloadAction}
          className="w-full mt-4 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-500/20 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <Download className="w-5 h-5" />
          {format.toUpperCase()} İndir
        </button>
      )}
      
      {!isComplete && (
         <div className="flex items-center justify-center gap-2 text-slate-500 text-sm mt-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Medya akışı işleniyor...</span>
         </div>
      )}
    </div>
  );
};