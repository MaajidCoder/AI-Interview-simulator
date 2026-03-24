import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api/interviews'
});

export const startInterview = (data) => api.post('/generate', data);
export const submitAnswer = (data) => api.post('/submit', data);
export const getHistory = () => api.get('/history');
export const getInterviewDetails = (id) => api.get(`/${id}`);

export default api;
