
import { GoogleGenAI, GenerateContentResponse, Chat } from "@google/genai";
import { ChatConfig, Message } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Correct initialization using process.env.API_KEY directly as a named parameter.
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async sendMessage(
    message: string,
    history: Message[],
    config: ChatConfig,
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    // Prepare conversation history for the model.
    const formattedHistory = history.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    // Create a new GoogleGenAI instance right before the call to ensure the latest API key is used.
    const aiInstance = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Model configuration.
    const generationConfig: any = {
      temperature: config.temperature,
      topP: config.topP,
      topK: config.topK,
      maxOutputTokens: config.maxOutputTokens,
      systemInstruction: config.systemInstruction,
    };

    // Configure thinking budget for Gemini 3 and 2.5 series if enabled.
    if (config.thinkingBudget > 0) {
      generationConfig.thinkingConfig = { thinkingBudget: config.thinkingBudget };
    }

    const chatSession = aiInstance.chats.create({
      model: config.model,
      config: generationConfig,
      history: formattedHistory
    });

    try {
      if (onChunk) {
        // Use streaming mode for real-time text updates.
        const result = await chatSession.sendMessageStream({ message });
        let fullText = "";
        for await (const chunk of result) {
          // Extract text using the .text property (not a method).
          const text = (chunk as GenerateContentResponse).text || "";
          fullText += text;
          onChunk(text);
        }
        return fullText;
      } else {
        const result = await chatSession.sendMessage({ message });
        // Extract text using the .text property.
        return result.text || "";
      }
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
