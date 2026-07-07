import axios from 'axios';
import { ApiResponse, GenerationRequest, ImageGenerationRequest } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Caption Generation
export const generateCaption = async (request: GenerationRequest): Promise<ApiResponse<string>> => {
  try {
    const response = await api.post('/api/generate/caption', request);
    return response.data;
  } catch (error: any) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to generate caption',
    };
  }
};

// Content Ideas
export const generateIdeas = async (topic: string): Promise<ApiResponse<any>> => {
  try {
    const response = await api.post('/api/generate/ideas', { topic });
    return response.data;
  } catch (error: any) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to generate ideas',
    };
  }
};

// Image Generation
export const generateImage = async (request: ImageGenerationRequest): Promise<ApiResponse<string>> => {
  try {
    const response = await api.post('/api/generate/image', request);
    return response.data;
  } catch (error: any) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to generate image',
    };
  }
};

// Hashtag Suggestions
export const generateHashtags = async (content: string): Promise<ApiResponse<string[]>> => {
  try {
    const response = await api.post('/api/generate/hashtags', { content });
    return response.data;
  } catch (error: any) {
    return {
      success: false,
      error: error.response?.data?.error || 'Failed to generate hashtags',
    };
  }
};

export default api;
