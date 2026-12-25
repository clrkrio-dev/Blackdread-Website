import axios from 'axios';

// The backend API. In development it defaults to the local backend
// (Backend/server.js on port 5000); set VITE_API_URL to override, which is
// required for production builds. Requests carry the http-only session
// cookie (withCredentials), so the token itself never touches JavaScript.
const baseURL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000' : '');

export const apiEnabled = Boolean(baseURL);

export const api = axios.create({
  baseURL: baseURL || undefined,
  withCredentials: true,
});
