import React from 'react';

const STEPS = [
  { key: 'pending',    label: 'Queued'        },
  { key: 'processing', label: 'AI processing' },
  { key: 'completed',  label: 'Done!'          },
];

const ProgressBar = ({ status, progress }) => {
  const stepIdx = STEPS.findIndex(s => s.key === status);

  return (
    <div className="flex flex-col gap-5">
      {/* Step indicators */}
      <div className="flex items-center justify-between">
        {STEPS.map((step, i) => (
          <React.Fragment key={step.key}>
            <div className="flex flex-col items-center gap-1.5">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500"
                style={i <= stepIdx
                  ? { background: 'linear-gradient(135deg, var(--accent), var(--accent-light))', color: '#fff', boxShadow: '0 0 14px var(--accent-glow)' }
                  : { background: 'var(--bg-secondary)', color: 'var(--text-muted)', border: '1px solid var(--border)' }
                }
              >
                {i < stepIdx ? '✓' : i + 1}
              </div>
              <span className="text-xs" style={{ color: i <= stepIdx ? 'var(--accent)' : 'var(--text-muted)' }}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="flex-1 mx-2 h-0.5 rounded overflow-hidden" style={{ background: 'var(--border)' }}>
                <div
                  className="h-full rounded transition-all duration-700 ease-in-out"
                  style={{
                    width: i < stepIdx ? '100%' : '0%',
                    background: 'linear-gradient(90deg, var(--accent), var(--accent-light))',
                  }}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Progress bar */}
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
        <div
          className="h-full rounded-full transition-all duration-700 ease-in-out"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--accent), var(--accent-light))',
          }}
        />
      </div>

      <p className="text-center text-xs" style={{ color: 'var(--text-muted)' }}>
        {status === 'pending'    && '⏳ Waiting in queue…'}
        {status === 'processing' && '🧠 AI is fitting the cloth on your photo…'}
        {status === 'completed'  && '✅ Your virtual try-on is ready!'}
      </p>
    </div>
  );
};

export default ProgressBar;