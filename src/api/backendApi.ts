import axios from 'axios';
import {AuthResponse, Team, Match, League} from '../types';
import {useAuthStore} from '../store/authStore';

const API_BASE_URL = __DEV__
  ? 'http://localhost:3000/api'
  : 'https://your-api-domain.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  register: async (email: string, password: string, name: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', {email, password, name});
    return response.data;
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', {email, password});
    return response.data;
  },

  socialLogin: async (provider: 'google' | 'apple', token: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/social', {provider, token});
    return response.data;
  },
};

export const teamsApi = {
  getAllTeams: async (): Promise<Team[]> => {
    const response = await api.get('/teams');
    return response.data;
  },

  getTeamById: async (teamId: string): Promise<Team> => {
    const response = await api.get(`/teams/${teamId}`);
    return response.data;
  },

  getTeamMatches: async (teamId: string): Promise<Match[]> => {
    const response = await api.get(`/teams/${teamId}/matches`);
    return response.data;
  },
};

export const searchApi = {
  searchTeams: async (query: string): Promise<Team[]> => {
    const response = await api.get('/search/teams', {params: {q: query}});
    return response.data;
  },

  searchLeagues: async (query: string): Promise<League[]> => {
    const response = await api.get('/search/leagues', {params: {q: query}});
    return response.data;
  },
};

export default api;
