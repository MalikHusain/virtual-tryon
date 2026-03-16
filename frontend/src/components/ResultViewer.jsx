import React, { useState, useRef, useCallback } from 'react';
import { Download, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';

const ResultViewer = ({ resultUrl, originalUrl, onReset }) => {
  const [sliderX, setSliderX]   = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [zoom, setZoom]         = useState(false);
  const containerRef            = useRef();

  const updateSlider = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x    = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setSliderX(x);
  }, []);

  const onMouseMove = (e) => isDragging && updateSlider(e.clientX);
  const onTouchMove = (e) => isDragging && updateSlider(e.touches[0].clientX);

  const handleDownload = () => {
    const a    = document.createElement('a');
    a.href     = resultUrl;
    a.download = 'virtual-tryon-result.png';
    a.target   = '_blank';
    a.click();
  };

  return (
    <div className="flex flex-col gap-4 animate-fade-up">
      {/* Toolbar */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h3
          className="font-bold text-lg text-gradient"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Your Try‑On Result
        </h3>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setZoom(!zoom)}
            className="btn-ghost flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg"
          >
            {zoom ? <ZoomOut size={13} /> : <ZoomIn size={13} />}
            {zoom ? 'Fit' : 'Zoom'}
          </button>
          <button
            onClick={handleDownload}
            className="btn-primary flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-semibold"
          >
            <Download size={13} /> Download
          </button>
          <button
            onClick={onReset}
            className="btn-ghost flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg"
          >
            <RotateCcw size={13} /> Try Another
          </button>
        </div>
      </div>

      {/* Compare slider */}
      <div
        ref={containerRef}
        className="relative rounded-2xl overflow-hidden cursor-col-resize select-none"
        style={{
          height: zoom ? 'auto' : '400px',
          border: '1px solid var(--border)',
        }}
        onMouseMove={onMouseMove}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onTouchMove={onTouchMove}
        onTouchEnd={() => setIsDragging(false)}
      >
        {/* Result image */}
        <img
          src={resultUrl}
          alt="try-on result"
          className="w-full object-cover"
          style={{ height: zoom ? 'auto' : '400px' }}
        />

        {/* Original clipped overlay */}
        {originalUrl && (
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderX}%` }}
          >
            <img
              src={originalUrl}
              alt="original"
              className="object-cover"
              style={{
                width: `${100 / (sliderX / 100)}%`,
                height: zoom ? 'auto' : '400px',
                maxWidth: 'none',
              }}
            />
          </div>
        )}

        {/* Divider + handle */}
        {originalUrl && (
          <div
            className="absolute inset-y-0 flex items-center justify-center"
            style={{ left: `calc(${sliderX}% - 1px)` }}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
          >
            <div style={{ width: '2px', height: '100%', background: 'rgba(255,255,255,0.8)' }} />
            <div
              className="absolute w-9 h-9 rounded-full flex items-center justify-center cursor-col-resize shadow-xl"
              style={{ background: '#fff' }}
            >
              <span className="text-gray-700 text-xs font-bold select-none">⇔</span>
            </div>
          </div>
        )}

        {/* Labels */}
        {originalUrl && (
          <>
            <span className="absolute top-3 left-3 text-xs text-white px-2 py-1 rounded-full" style={{ background: 'rgba(0,0,0,0.6)' }}>Original</span>
            <span className="absolute top-3 right-3 text-xs text-white px-2 py-1 rounded-full" style={{ background: 'var(--accent-dark)' }}>Try‑On</span>
          </>
        )}
      </div>

      <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
        ← Drag the slider to compare original vs try-on →
      </p>
    </div>
  );
};

export default ResultViewer;