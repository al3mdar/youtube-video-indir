import React from 'react';
import { DownloadFormat } from '../types';
import { Video, Music } from 'lucide-react';

interface FormatSelectorProps {
  selectedFormat: DownloadFormat;
  onSelect: (format: DownloadFormat) => void;
  disabled?: boolean;
}

export const FormatSelector: React.FC<FormatSelectorProps> = ({ selectedFormat, onSelect, disabled }) => {
  return (
    <div className="flex w-full gap-4 mb-6">
      <button
        onClick={() => onSelect(DownloadFormat.MP4)}
        disabled={disabled}
        className={`flex-1 flex items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 ${
          selectedFormat === DownloadFormat.MP4
            ? 'border-brand-500 bg-brand-500/10 text-brand-400 shadow-lg shadow-brand-500/20'
            : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700 hover:bg-slate-800'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <Video className="w-5 h-5" />
        <div className="text-left">
          <div className="font-bold">Video (MP4)</div>
          <div className="text-xs opacity-70">Yüksek Kalite Video</div>
        </div>
      </button>

      <button
        onClick={() => onSelect(DownloadFormat.MP3)}
        disabled={disabled}
        className={`flex-1 flex items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 ${
          selectedFormat === DownloadFormat.MP3
            ? 'border-brand-500 bg-brand-500/10 text-brand-400 shadow-lg shadow-brand-500/20'
            : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700 hover:bg-slate-800'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <Music className="w-5 h-5" />
        <div className="text-left">
          <div className="font-bold">Ses (MP3)</div>
          <div className="text-xs opacity-70">Sadece Ses Dosyası</div>
        </div>
      </button>
    </div>
  );
};