import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';
const api  = axios.create({ baseURL: BASE, timeout: 300000 }); // 5 minutes

export const startTryOn = async (personFile, clothFile) => {
  const form = new FormData();
  form.append('person_image', personFile);
  form.append('cloth_image',  clothFile);
  const { data } = await api.post('/api/tryon/start', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
};

export const getJobStatus = async (jobId) => {
  const { data } = await api.get(`/api/tryon/status/${jobId}`);
  return data;
};

export const getSampleGarments = async () => {
  const { data } = await api.get('/api/garments');
  return data;
};

export const healthCheck = async () => {
  const { data } = await api.get('/api/health');
  return data;
};


