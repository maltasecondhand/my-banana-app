import { GoogleGenAI } from "@google/genai";
export const generateImage = async (prompt, refs, config) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const parts = [{ text: prompt }];
  refs.forEach(r => parts.push({ inlineData: { data: r.url.split(',')[1], mimeType: r.mimeType } }));
  const res = await ai.models.generateContent({ model: 'gemini-3-pro-image-preview', contents: { parts }, config: { imageConfig: { aspectRatio: config.aspectRatio || '1:1', imageSize: config.imageSize || '1K' } } });
  const part = res.candidates[0].content.parts.find(p => p.inlineData);
  return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
};