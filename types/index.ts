// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
  subscription: SubscriptionPlan;
}

export type SubscriptionPlan = 'free' | 'pro' | 'enterprise';

// Content Types
export interface ContentIdea {
  id: string;
  userId: string;
  title: string;
  description: string;
  topic: string;
  tone: string;
  platform: Platform;
  createdAt: Date;
  updatedAt: Date;
}

export interface Caption {
  id: string;
  userId: string;
  content: string;
  platform: Platform;
  hashtags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface PostPreview {
  id: string;
  userId: string;
  caption: string;
  imageUrl?: string;
  platform: Platform;
  likes?: number;
  comments?: number;
  shares?: number;
}

export type Platform = 'instagram' | 'tiktok' | 'youtube' | 'twitter' | 'linkedin';

// AI Model Types
export type AIModel = 'claude-sonnet-4.5' | 'gpt-5.2' | 'gemini-3-flash' | 'emergent-universal';
export type ImageModel = 'gemini-nano-banana' | 'gpt-image-1';

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface GenerationRequest {
  prompt: string;
  model: AIModel;
  temperature?: number;
  maxTokens?: number;
}

export interface ImageGenerationRequest {
  prompt: string;
  model: ImageModel;
  size?: '256x256' | '512x512' | '1024x1024';
}
