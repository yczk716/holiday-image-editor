import React, { useState, useRef } from 'react';
import { fileToBase64, editImageWithGemini } from './services/geminiService';
import { AppStatus } from './types';
import { LoadingOverlay } from './components/LoadingOverlay';
import { ImageComparator } from './components/ImageComparator';

const DEFAULT_PROMPT = "Identify the key objects in the image (such as characters, plushies, animals, or people). Add realistic Christmas hats to these key objects. CRITICAL EXECUTION RULES: 1. Head Detection: Strictly identify the head vs. non-head areas; hats must be placed ONLY on the heads. 2. Orientation Awareness: Check the orientation of each object. If an object is upside-down, its hat MUST also be upside-down to naturally match the object's posture. 3. Cleanup: Remove all watermarks and text overlays from all corners of the image.";

const App: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [prompt, setPrompt] = useState<string>(DEFAULT_PROMPT);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
        setGeneratedImage(null);
        setStatus(AppStatus.IDLE);
        setError(null);
      } else {
        setError("Please upload a valid image file (PNG, JPG, WebP).");
      }
    }
  };

  const handleGenerate = async () => {
    if (!selectedFile || !previewUrl) return;

    setStatus(AppStatus.LOADING);
    setError(null);

    try {
      const base64Data = await fileToBase64(selectedFile);
      const resultImageUrl = await editImageWithGemini(base64Data, selectedFile.type, prompt);
      
      setGeneratedImage(resultImageUrl);
      setStatus(AppStatus.SUCCESS);
    } catch (err: any) {
      setError(err.message || "Something went wrong during generation.");
      setStatus(AppStatus.ERROR);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `holiday-edit-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-green-50 p-6 md:p-12">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-sm mb-2">
            <span className="text-3xl">🎅🎁✨</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Smart Holiday Hat Editor
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Upload any photo. AI will identify key subjects (even upside-down ones!), find their heads, and add festive hats correctly. Watermarks are automatically removed.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="p-8">
            
            {/* Input Section */}
            <div className="space-y-6">
              
              {/* File Upload */}
              {!previewUrl ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="group relative border-2 border-dashed border-slate-300 hover:border-red-400 hover:bg-red-50/30 rounded-2xl h-64 flex flex-col items-center justify-center cursor-pointer transition-all duration-300"
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                  <div className="p-4 bg-slate-100 text-slate-400 rounded-full mb-4 group-hover:scale-110 transition-transform">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                  </div>
                  <p className="font-medium text-slate-600 group-hover:text-red-500">Click to upload an image</p>
                  <p className="text-sm text-slate-400 mt-1">PNG, JPG, WebP up to 10MB</p>
                </div>
              ) : (
                <div className="relative">
                   {/* Preview Area */}
                   {!generatedImage && (
                     <div className="relative aspect-video w-full max-h-[400px] bg-slate-100 rounded-xl overflow-hidden flex items-center justify-center border border-slate-200">
                        <img src={previewUrl} alt="Preview" className="w-full h-full object-contain" />
                        <button 
                          onClick={() => {
                            setPreviewUrl(null);
                            setSelectedFile(null);
                            setGeneratedImage(null);
                            setStatus(AppStatus.IDLE);
                          }}
                          className="absolute top-4 right-4 bg-white/90 hover:bg-white text-slate-700 p-2 rounded-lg shadow-sm backdrop-blur-sm transition-all"
                          title="Remove image"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                        {status === AppStatus.LOADING && <LoadingOverlay />}
                     </div>
                   )}
                </div>
              )}

              {/* Controls */}
              <div className="space-y-4">
                <div>
                  <label htmlFor="prompt" className="block text-sm font-medium text-slate-700 mb-1">
                    Instruction Prompt
                  </label>
                  <textarea
                    id="prompt"
                    rows={4}
                    className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all outline-none resize-none text-slate-700 placeholder:text-slate-400"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    disabled={status === AppStatus.LOADING}
                  />
                  <p className="text-xs text-slate-500 mt-2">
                    Default instructions are optimized for head detection and orientation. Feel free to tweak.
                  </p>
                </div>

                {error && (
                  <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-lg text-sm flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                    {error}
                  </div>
                )}

                <div className="flex justify-end">
                   <button
                    onClick={handleGenerate}
                    disabled={!selectedFile || status === AppStatus.LOADING}
                    className={`
                      relative overflow-hidden px-8 py-3 rounded-xl font-semibold text-white transition-all transform
                      ${!selectedFile || status === AppStatus.LOADING 
                        ? 'bg-slate-300 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg hover:shadow-red-500/30 active:scale-95'}
                    `}
                  >
                    {status === AppStatus.LOADING ? 'Generating...' : '✨ Create Holiday Magic'}
                  </button>
                </div>
              </div>
            </div>

            {/* Results Section */}
            {previewUrl && generatedImage && (
              <ImageComparator 
                originalUrl={previewUrl}
                generatedUrl={generatedImage}
                onDownload={handleDownload}
              />
            )}

          </div>
        </div>

        <div className="text-center text-slate-400 text-sm">
          Powered by Gemini 2.5 Flash Image
        </div>
      </div>
    </div>
  );
};

export default App;