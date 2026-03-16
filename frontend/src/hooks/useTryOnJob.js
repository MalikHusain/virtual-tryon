import { useState, useEffect, useRef } from 'react';
import { getJobStatus } from '../utils/api';

export const useTryOnJob = (jobId) => {
  const [status,    setStatus]    = useState(null);
  const [resultUrl, setResultUrl] = useState(null);
  const [error,     setError]     = useState(null);
  const [progress,  setProgress]  = useState(0);
  const intervalRef               = useRef(null);

  useEffect(() => {
    if (!jobId) return;
    setStatus('pending');
    setProgress(10);

    const poll = async () => {
      try {
        const data = await getJobStatus(jobId);
        setStatus(data.status);
        if (data.status === 'processing') setProgress(p => Math.min(p + 15, 85));
        if (data.status === 'completed') {
          setProgress(100);
          setResultUrl(data.result_url);
          clearInterval(intervalRef.current);
        }
        if (data.status === 'failed') {
          setError(data.error || 'Try-on failed. Please try again.');
          clearInterval(intervalRef.current);
        }
      } catch {
        setError('Could not reach server. Is the backend running?');
        clearInterval(intervalRef.current);
      }
    };

    poll();
    intervalRef.current = setInterval(poll, 3000);
    return () => clearInterval(intervalRef.current);
  }, [jobId]);

  return { status, resultUrl, error, progress };
};