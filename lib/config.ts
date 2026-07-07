export const CONFIG = {
  // API Keys
  GEMINI_API_KEY: process.env.NEXT_PUBLIC_GEMINI_API_KEY,
  OPENAI_API_KEY: process.env.NEXT_PUBLIC_OPENAI_API_KEY,

  // Firebase Config
  FIREBASE_CONFIG: {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  },

  // App Config
  APP_NAME: 'Creator Studio',
  APP_DESCRIPTION: 'AI-powered content creation platform',
  API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',

  // Features
  FEATURES: {
    AI_CAPTION_GENERATION: true,
    IMAGE_GENERATION: true,
    VIDEO_GENERATION: true,
    VOICE_GENERATION: true,
    MUSIC_GENERATION: true,
    SCHEDULING: true,
    ANALYTICS: true,
  },

  // Platforms
  PLATFORMS: {
    INSTAGRAM: 'instagram',
    TIKTOK: 'tiktok',
    YOUTUBE: 'youtube',
    TWITTER: 'twitter',
    LINKEDIN: 'linkedin',
  },

  // AI Models
  AI_MODELS: [
    { id: 'claude-sonnet-4.5', name: 'Claude Sonnet 4.5', category: 'text', recommended: true },
    { id: 'gpt-5.2', name: 'GPT-5.2', category: 'text' },
    { id: 'gemini-3-flash', name: 'Gemini 3 Flash', category: 'text' },
    { id: 'emergent-universal', name: 'Emergent Universal LLM', category: 'text', free: true },
  ],

  // Image Models
  IMAGE_MODELS: [
    { id: 'gemini-nano-banana', name: 'Gemini Nano Banana', recommended: true },
    { id: 'gpt-image-1', name: 'OpenAI Image Generation' },
  ],
}
