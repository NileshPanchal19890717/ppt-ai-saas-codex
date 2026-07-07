import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');

export const generateWithGemini = async (prompt: string, maxTokens: number = 500) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const result = await model.generateContent(prompt);
    const response = result.response;
    return response.text();
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    throw new Error('Failed to generate content with Gemini');
  }
};

export const generateImageWithGemini = async (prompt: string) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro-vision' });
    // Note: This is a placeholder - Gemini doesn't generate images directly
    // Use the caption generation instead
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error: any) {
    console.error('Gemini Image Generation Error:', error);
    throw new Error('Failed to generate image with Gemini');
  }
};
