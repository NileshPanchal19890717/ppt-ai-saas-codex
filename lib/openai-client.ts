import { Configuration, OpenAIApi } from 'openai';

const configuration = new Configuration({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
});

const openai = new OpenAIApi(configuration);

export const generateWithOpenAI = async (prompt: string, maxTokens: number = 500) => {
  try {
    const response = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: maxTokens,
      temperature: 0.7,
    });

    return response.data.choices[0]?.message?.content || '';
  } catch (error: any) {
    console.error('OpenAI API Error:', error);
    throw new Error('Failed to generate content with OpenAI');
  }
};

export const generateImageWithOpenAI = async (prompt: string, size: '256x256' | '512x512' | '1024x1024' = '512x512') => {
  try {
    const response = await openai.createImage({
      prompt,
      n: 1,
      size,
    });

    return response.data.data[0]?.url || '';
  } catch (error: any) {
    console.error('OpenAI Image Generation Error:', error);
    throw new Error('Failed to generate image with OpenAI');
  }
};
