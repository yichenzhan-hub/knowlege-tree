import axios from 'axios';

const baseURL = typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL
  ? import.meta.env.VITE_API_URL
  : 'http://127.0.0.1:8000';

export const api = axios.create({ baseURL });
