import React, { useRef, useState } from 'react';
import { Upload, X, ImageIcon } from 'lucide-react';

const ImageDropZone = ({ label, sublabel, value, onChange, accept = 'image/*' }) => {
  const inputRef = useRef();
  const [dragging, setDragging] = useState(false);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    onChange(file);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const preview = value ? URL.createObjectURL(value) : null;

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
        {label}
      </p>

      <div
        className={`relative rounded-2xl border-2 border-dashed transition-all duration-200 cursor-pointer overflow-hidden
          ${dragging ? 'drop-zone-active' : ''}`}
        style={{
          minHeight: '210px',
          borderColor: preview ? 'var(--accent)' : 'var(--border)',
          background: preview ? 'var(--accent-subtle)' : 'var(--bg-card)',
        }}
        onClick={() => !preview && inputRef.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        {preview ? (
          <>
            <img
              src={preview}
              alt="preview"
              className="w-full object-cover"
              style={{ maxHeight: '320px' }}
            />
            <button
              onClick={(e) => { e.stopPropagation(); onChange(null); }}
              className="absolute top-3 right-3 rounded-full p-1.5 transition-colors"
              style={{ background: 'rgba(0,0,0,0.65)' }}
              onMouseEnter={e => e.currentTarget.style.background = '#dc2626'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.65)'}
            >
              <X size={13} className="text-white" />
            </button>
            <div className="absolute bottom-0 left-0 right-0 px-3 py-2" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
              <p className="text-xs text-white truncate">{value?.name}</p>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 h-full py-12 px-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: 'var(--accent-subtle)', border: '1px solid var(--border-hover)' }}
            >
              <ImageIcon size={24} style={{ color: 'var(--accent)' }} />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                Drop here or{' '}
                <span style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                  browse
                </span>
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{sublabel}</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              <Upload size={11} />
              <span>PNG · JPG · WEBP up to 10 MB</span>
            </div>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />
    </div>
  );
};

export default ImageDropZone;