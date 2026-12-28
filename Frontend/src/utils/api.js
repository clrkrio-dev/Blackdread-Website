import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000' : '');

export const apiEnabled = Boolean(baseURL);

export const api = axios.create({
  baseURL: baseURL || undefined,
  withCredentials: true,
});
