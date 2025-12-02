import React, { useState } from 'react';
import { Download, Youtube, Search, AlertCircle, ShieldCheck, Zap, Globe, Loader2 } from 'lucide-react';
import { DownloadFormat, DownloadState, VideoMetadata } from './types';
import { extractVideoId, fetchVideoDetails, fetchStreamUrl } from './utils/helpers';
import { FormatSelector } from './components/FormatSelector';
import { VideoPreview } from './components/VideoPreview';
import { ProcessingStatus } from './components/ProcessingStatus';

const App: React.FC = () => {
  const [url, setUrl] = useState('');
  const [downloadState, setDownloadState] = useState<DownloadState>(DownloadState.IDLE);
  const [videoMetadata, setVideoMetadata] = useState<VideoMetadata | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<DownloadFormat>(DownloadFormat.MP4);
  const [error, setError] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUrl(e.target.value);
    setError(null);
    if (downloadState !== DownloadState.IDLE) {
      setDownloadState(DownloadState.IDLE);
      setVideoMetadata(null);
    }
  };

  const handleFetchInfo = async () => {
    const videoId = extractVideoId(url);
    if (!videoId) {
      setError("Lütfen geçerli bir YouTube adresi girin");
      return;
    }

    setDownloadState(DownloadState.FETCHING_INFO);
    try {
      const metadata = await fetchVideoDetails(videoId);
      setVideoMetadata(metadata);
      setDownloadState(DownloadState.READY);
    } catch (err) {
      setError("Video bilgileri alınamadı. Lütfen tekrar deneyin.");
      setDownloadState(DownloadState.IDLE);
    }
  };

  const handleStartConversion = () => {
    if (downloadState !== DownloadState.READY) return;
    setDownloadState(DownloadState.CONVERTING);
    
    // Simulate conversion/preparation time before showing the download button
    setTimeout(() => {
      setDownloadState(DownloadState.COMPLETED);
    }, 2000);
  };

  const handleDownload = async () => {
    if (!videoMetadata) return;
    
    setIsDownloading(true);
    try {
      // Fetch the real download URL from the helper
      const { url: streamUrl } = await fetchStreamUrl(videoMetadata.url, selectedFormat);
      
      // Sanitize filename from metadata title
      const safeTitle = videoMetadata.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      const filename = `${safeTitle}.${selectedFormat}`;

      // Create a temporary link to trigger download
      const link = document.createElement('a');
      link.href = streamUrl;
      link.setAttribute('download', filename); // Try to force filename
      link.target = "_blank"; // Open in new tab just in case CORS blocks direct download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
    } catch (err) {
      setError("İndirme linki oluşturulamadı. Servis şu anda yoğun olabilir.");
      console.error(err);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleClear = () => {
    setUrl('');
    setVideoMetadata(null);
    setDownloadState(DownloadState.IDLE);
    setError(null);
    setIsDownloading(false);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-white selection:bg-brand-500/30">
      {/* Navbar */}
      <nav className="border-b border-slate-800/50 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-500 p-1.5 rounded-lg">
               <Download className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">Stream<span className="text-brand-400">Save</span></span>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-400">
             <a href="#" className="hover:text-brand-400 transition-colors">Nasıl Çalışır?</a>
             <a href="#" className="hover:text-brand-400 transition-colors">SSS</a>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 pt-12 pb-20">
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 pb-2">
            YouTube'dan MP4 ve MP3 İndir
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Yüksek kaliteli videoları ve sesleri anında dönüştürün ve indirin. Üyelik gerektirmez.
          </p>
        </div>

        <div className="bg-slate-900/40 border border-slate-800/60 p-6 md:p-8 rounded-3xl backdrop-blur-sm shadow-2xl">
          {/* Input Area */}
          <div className="relative mb-8">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Youtube className="w-6 h-6 text-slate-500" />
            </div>
            <input
              type="text"
              placeholder="YouTube linkini buraya yapıştırın..."
              value={url}
              onChange={handleUrlChange}
              disabled={downloadState !== DownloadState.IDLE && downloadState !== DownloadState.FETCHING_INFO && downloadState !== DownloadState.ERROR}
              className="w-full bg-slate-950 border border-slate-700 text-slate-100 text-lg rounded-2xl py-5 pl-14 pr-32 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all placeholder:text-slate-600 shadow-inner"
            />
            <div className="absolute right-2 top-2 bottom-2">
              {downloadState === DownloadState.IDLE || downloadState === DownloadState.ERROR ? (
                <button
                  onClick={handleFetchInfo}
                  className="h-full bg-brand-600 hover:bg-brand-500 text-white px-6 rounded-xl font-semibold transition-all shadow-lg shadow-brand-500/20 flex items-center gap-2"
                >
                  Başlat <Search className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleClear}
                  className="h-full bg-slate-800 hover:bg-slate-700 text-slate-300 px-6 rounded-xl font-medium transition-all"
                >
                  Temizle
                </button>
              )}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="w-5 h-5" />
              {error}
            </div>
          )}

          {/* Loading State for Metadata */}
          {downloadState === DownloadState.FETCHING_INFO && (
            <div className="py-12 flex flex-col items-center justify-center text-slate-500 space-y-4 animate-in fade-in">
              <div className="relative">
                 <div className="w-12 h-12 border-4 border-slate-700 border-t-brand-500 rounded-full animate-spin"></div>
              </div>
              <p>Video bilgileri alınıyor...</p>
            </div>
          )}

          {/* Main Content Area */}
          {videoMetadata && (
            <div className="space-y-6">
              <VideoPreview 
                metadata={videoMetadata} 
                onClear={handleClear}
                selectedFormat={selectedFormat}
              />

              {downloadState === DownloadState.READY && (
                 <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100">
                    <FormatSelector 
                      selectedFormat={selectedFormat} 
                      onSelect={setSelectedFormat}
                    />
                    
                    <button
                      onClick={handleStartConversion}
                      className="w-full bg-brand-600 hover:bg-brand-500 text-white text-lg font-bold py-5 rounded-2xl shadow-xl shadow-brand-500/25 transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-3"
                    >
                      <Zap className="w-5 h-5 fill-current" />
                      {selectedFormat.toUpperCase()} Hazırla
                    </button>
                 </div>
              )}

              <ProcessingStatus 
                isProcessing={downloadState === DownloadState.CONVERTING}
                isComplete={downloadState === DownloadState.COMPLETED}
                format={selectedFormat}
                onDownloadAction={handleDownload}
              />

              {/* Download Loading Indicator Overlay for the specific action */}
              {isDownloading && (
                <div className="flex justify-center items-center gap-2 text-brand-400 mt-2 animate-in fade-in">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-sm">Güvenli indirme linki oluşturuluyor...</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-center md:text-left">
           <div className="p-6 rounded-2xl bg-slate-900/20 border border-slate-800/50">
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 text-brand-400 mx-auto md:mx-0">
                 <Zap className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-white mb-2">Şimşek Hızında</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Gelişmiş bulut işleme teknolojisi sayesinde indirmeleriniz dakikalar değil, saniyeler sürer.</p>
           </div>
           <div className="p-6 rounded-2xl bg-slate-900/20 border border-slate-800/50">
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 text-brand-400 mx-auto md:mx-0">
                 <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-white mb-2">Güvenli ve Gizli</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Veri kaydı yok. İndirmeleriniz güvenli bir şekilde işlenir ve hemen silinir.</p>
           </div>
           <div className="p-6 rounded-2xl bg-slate-900/20 border border-slate-800/50">
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 text-brand-400 mx-auto md:mx-0">
                 <Globe className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-white mb-2">Evrensel Destek</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Windows, Mac, iOS ve Android dahil tüm cihazlarda sorunsuz çalışır.</p>
           </div>
        </div>
      </main>

      <footer className="border-t border-slate-900 py-8 text-center text-slate-600 text-sm">
        <p>&copy; {new Date().getFullYear()} StreamSave. Tüm hakları saklıdır.</p>
        <p className="mt-2 text-xs opacity-50">Bu bir frontend demo uygulamasıdır ve halka açık API'leri kullanır.</p>
      </footer>
    </div>
  );
};

export default App;