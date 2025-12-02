import React from 'react';
import { VideoMetadata, DownloadFormat } from '../types';
import { Clock, User } from 'lucide-react';

interface VideoPreviewProps {
  metadata: VideoMetadata;
  onClear: () => void;
  selectedFormat: DownloadFormat;
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({ metadata, onClear, selectedFormat }) => {
  return (
    <div className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row">
        {/* Thumbnail Section */}
        <div className="relative md:w-2/5 aspect-video md:aspect-auto group overflow-hidden">
          <img
            src={metadata.thumbnail}
            alt={metadata.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent md:bg-gradient-to-r" />
          
          <div className="absolute bottom-3 left-3 flex gap-2">
            <span className="bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-xs font-medium text-white flex items-center gap-1">
              <Clock className="w-3 h-3" /> {metadata.duration}
            </span>
          </div>
        </div>

        {/* Info Section */}
        <div className="p-6 md:w-3/5 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start gap-4 mb-2">
              <h3 className="text-xl font-bold text-slate-100 line-clamp-2 leading-tight">
                {metadata.title}
              </h3>
            </div>
            
            <div className="flex items-center gap-2 text-slate-400 mb-6">
              <User className="w-4 h-4" />
              <span className="text-sm font-medium">{metadata.author}</span>
            </div>
            
            <div className="space-y-2">
               <div className="flex items-center gap-2 text-xs text-brand-400 font-semibold uppercase tracking-wider">
                  Seçilen Format
               </div>
               <div className="text-3xl font-bold text-white tracking-tight">
                  {selectedFormat.toUpperCase()}
               </div>
            </div>
          </div>
          
          <button 
            onClick={onClear}
            className="mt-6 md:mt-0 text-xs text-slate-500 hover:text-slate-300 underline self-start transition-colors"
          >
            Videoyu Değiştir
          </button>
        </div>
      </div>
    </div>
  );
};