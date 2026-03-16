import React, { useState } from 'react';
import { Wand2, AlertCircle, CheckCircle2 } from 'lucide-react';
import ImageDropZone from '../components/ImageDropZone';
import SampleGarments from '../components/SampleGarments';
import ProgressBar from '../components/ProgressBar';
import ResultViewer from '../components/ResultViewer';
import { startTryOn } from '../utils/api';
import { useTryOnJob } from '../hooks/useTryOnJob';

const TryOnPage = () => {
  const [personFile, setPersonFile]   = useState(null);
  const [clothFile, setClothFile]     = useState(null);
  const [jobId, setJobId]             = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading]         = useState(false);

  const { status, resultUrl, error: jobError, progress } = useTryOnJob(jobId);

  const personPreview = personFile ? URL.createObjectURL(personFile) : null;

  const handleSubmit = async () => {
    if (!personFile || !clothFile) {
      setSubmitError('Please upload both a person photo and a garment image.');
      return;
    }
    setSubmitError('');
    setLoading(true);
    try {
      const res = await startTryOn(personFile, clothFile);
      setJobId(res.job_id);
    } catch (err) {
      const msg = err?.response?.data?.detail || err.message || 'Failed to start job.';
      setSubmitError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setJobId(null);
    setPersonFile(null);
    setClothFile(null);
    setSubmitError('');
  };

  const isProcessing = jobId && status !== 'completed' && status !== 'failed';
  const isDone       = status === 'completed' && resultUrl;
  const hasFailed    = status === 'failed' || jobError;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">

      {/* Hero */}
      <div className="text-center mb-14 animate-fade-up" style={{ animationDelay: '0ms', opacity: 0 }}>
        <div
          className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full mb-5"
          style={{ background: 'var(--accent-subtle)', border: '1px solid var(--border-hover)', color: 'var(--accent)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
          AI-Powered Virtual Try-On — Free to use
        </div>

        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif", color: 'var(--text-primary)' }}
        >
          See it on you,{' '}
          <span className="text-gradient">before you buy</span>
        </h1>

        <p className="max-w-lg mx-auto text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          Upload your photo and any garment — our AI drapes it on you in seconds.
          No fitting room needed.
        </p>

        {/* Stats row */}
        <div className="flex items-center justify-center gap-6 mt-6">
          {['Free to use', 'No sign-up', '~30s result'].map((s) => (
            <div key={s} className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              <CheckCircle2 size={13} style={{ color: 'var(--accent)' }} />
              {s}
            </div>
          ))}
        </div>
      </div>

      {/* Result view */}
      {isDone ? (
        <div className="max-w-3xl mx-auto">
          <ResultViewer
            resultUrl={resultUrl}
            originalUrl={personPreview}
            onReset={handleReset}
          />
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-6">

          {/* Left — Upload panel */}
          <div
            className="flex flex-col gap-5 p-6 rounded-3xl t-card animate-fade-up"
            style={{ animationDelay: '100ms', opacity: 0 }}
          >
            <div>
              <h2
                className="text-xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif", color: 'var(--text-primary)' }}
              >
                Upload photos
              </h2>
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                Upload your photo and the garment you want to try on
              </p>
            </div>

            <ImageDropZone
              label="Your photo"
              sublabel="Full-body or upper-body, good lighting"
              value={personFile}
              onChange={setPersonFile}
            />

            <div style={{ height: '1px', background: 'var(--border)' }} />

            <ImageDropZone
              label="Garment image"
              sublabel="Flat-lay or product image of the clothing"
              value={clothFile}
              onChange={setClothFile}
            />

            <SampleGarments onSelect={setClothFile} />

            {submitError && (
              <div
                className="flex items-start gap-2 text-xs px-3 py-2.5 rounded-xl"
                style={{ background: 'rgba(220,38,38,0.1)', border: '1px solid rgba(220,38,38,0.3)', color: '#fca5a5' }}
              >
                <AlertCircle size={14} className="mt-0.5 shrink-0" />
                {submitError}
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading || isProcessing || !personFile || !clothFile}
              className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 rounded-2xl font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ boxShadow: '0 4px 20px var(--accent-glow)' }}
            >
              <Wand2 size={17} />
              {loading ? 'Submitting…' : 'Try it on me!'}
            </button>
          </div>

          {/* Right — Status panel */}
          <div
            className="flex flex-col gap-5 p-6 rounded-3xl t-card animate-fade-up"
            style={{ animationDelay: '180ms', opacity: 0 }}
          >
            <div>
              <h2
                className="text-xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif", color: 'var(--text-primary)' }}
              >
                Result
              </h2>
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                Your try-on result will appear here
              </p>
            </div>

            {/* Empty state */}
            {!jobId && (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 py-16 text-center">
                <div
                  className="w-20 h-20 rounded-3xl flex items-center justify-center animate-pulse-glow"
                  style={{ background: 'var(--accent-subtle)', border: '1px solid var(--border-hover)' }}
                >
                  <Wand2 size={32} style={{ color: 'var(--accent)' }} />
                </div>
                <div>
                  <p className="text-sm font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                    Ready when you are
                  </p>
                  <p className="text-xs max-w-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    Upload your photo and a garment, then click{' '}
                    <strong style={{ color: 'var(--accent)' }}>"Try it on me!"</strong>
                  </p>
                </div>

                {/* Mini how-it-works */}
                <div
                  className="w-full rounded-xl p-4 mt-2"
                  style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
                >
                  <div className="flex flex-col gap-2">
                    {['Upload your photo', 'Pick or upload a garment', 'Get your result in ~30s'].map((s, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                          style={{ background: 'var(--accent-subtle)', color: 'var(--accent)', border: '1px solid var(--border-hover)' }}
                        >
                          {i + 1}
                        </span>
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Processing state */}
            {isProcessing && (
              <div className="flex flex-col gap-5">
                <ProgressBar status={status} progress={progress} />
                <div
                  className="rounded-xl p-4 text-xs leading-relaxed"
                  style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
                >
                  🤖 The AI is detecting your body pose, parsing the garment shape, and generating a photorealistic try-on.
                  This usually takes <strong style={{ color: 'var(--text-secondary)' }}>20–50 seconds</strong>.
                </div>
                {/* Shimmer preview placeholder */}
                <div className="rounded-2xl overflow-hidden" style={{ height: '180px' }}>
                  <div className="w-full h-full shimmer-bg" />
                </div>
              </div>
            )}

            {/* Failed state */}
            {hasFailed && (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ background: 'rgba(220,38,38,0.1)', border: '1px solid rgba(220,38,38,0.3)' }}
                >
                  <AlertCircle size={28} style={{ color: '#f87171' }} />
                </div>
                <div>
                  <p className="font-semibold" style={{ color: '#fca5a5' }}>Try-on failed</p>
                  <p className="text-xs mt-1 max-w-xs" style={{ color: 'var(--text-muted)' }}>
                    {jobError || 'Something went wrong. Please try again.'}
                  </p>
                </div>
                <button onClick={handleReset} className="btn-ghost text-sm px-4 py-2 rounded-xl">
                  Try again
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TryOnPage;