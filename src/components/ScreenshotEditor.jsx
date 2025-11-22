import React, { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import { Upload, Camera, Download, Image as ImageIcon } from 'lucide-react';
import ControlPanel from './ControlPanel';
import logo from '../assets/logo.png';

const ScreenshotEditor = () => {
  const [image, setImage] = useState(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [settings, setSettings] = useState({
    background: 'bg-gradient-to-br from-pink-500 to-orange-400',
    padding: 40,
    borderRadius: 10,
    shadow: 'shadow-xl',
  });
  const exportRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleScreenCapture = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ preferCurrentTab: false });
      const video = document.createElement('video');
      video.srcObject = stream;
      video.play();
      
      setIsCapturing(true);
      setCountdown(3);

      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            captureFrame(video, stream);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

    } catch (err) {
      console.error("Error capturing screen:", err);
      setIsCapturing(false);
    }
  };

  const captureFrame = (video, stream) => {
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      setImage(canvas.toDataURL('image/png'));
      
      stream.getTracks().forEach(track => track.stop());
      setIsCapturing(false);
  };

  const handleDownload = async () => {
    if (exportRef.current) {
      const dataUrl = await toPng(exportRef.current, { pixelRatio: 2 });
      const link = document.createElement('a');
      link.download = 'beautiful-screenshot.png';
      link.href = dataUrl;
      link.click();
    }
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden font-sans text-black">
      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col relative">
        {/* Toolbar */}
        <div className="h-20 bg-white border-b-2 border-black flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className='w-auto h-[50px]'/>
            <h1 className="text-2xl font-black tracking-tighter uppercase">OptiK</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-black text-black text-sm font-bold rounded-lg cursor-pointer hover:bg-gray-50 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none">
              <Upload className="w-4 h-4" />
              <span>Upload</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
            <button 
              onClick={handleScreenCapture}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-black text-black text-sm font-bold rounded-lg cursor-pointer hover:bg-gray-50 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
            >
              <Camera className="w-4 h-4" />
              <span>Capture</span>
            </button>
            <div className="w-px h-8 bg-gray-200 mx-2"></div>
            <button 
              onClick={handleDownload}
              disabled={!image}
              className="flex items-center gap-2 px-6 py-2.5 bg-black text-white border-2 border-black text-sm font-bold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[4px_4px_0px_0px_rgba(128,128,128,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(128,128,128,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 overflow-auto p-12 flex items-center justify-center relative bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]">
          {isCapturing && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
              <div className="text-9xl font-black text-black animate-pulse">
                {countdown}
              </div>
            </div>
          )}
          {image ? (
            <div 
              ref={exportRef}
              className={`transition-all duration-500 ease-out flex items-center justify-center ${settings.background.startsWith('bg-') ? settings.background : ''}`}
              style={{ 
                padding: `${settings.padding}px`,
                ...(!settings.background.startsWith('bg-') ? { 
                  background: settings.background,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                } : {})
              }}
            >
              <img 
                src={image} 
                alt="Screenshot" 
                className={`max-w-full max-h-[65vh] object-contain ${settings.shadow}`}
                style={{ borderRadius: `${settings.borderRadius}px` }}
              />
            </div>
          ) : (
            <div className="text-center">
              <div className="w-32 h-32 bg-white rounded-xl flex items-center justify-center mx-auto mb-6 border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <ImageIcon className="w-12 h-12 text-black" />
              </div>
              <h3 className="text-xl font-black text-black mb-2 uppercase tracking-tight">No image selected</h3>
              <p className="text-black font-medium max-w-xs mx-auto">Upload an image or capture your screen to start beautifying your screenshots.</p>
            </div>
          )}
        </div>
      </div>

      {/* Sidebar */}
      <ControlPanel settings={settings} updateSettings={setSettings} />
    </div>
  );
};

export default ScreenshotEditor;