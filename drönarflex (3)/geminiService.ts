import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Message } from '../types';

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
Du är en hjälpsam och professionell AI-assistent för företaget "Drönarflex".
Drönarflex använder avancerade drönare för att tvätta fasader, fönster och tak på höga byggnader.

Dina mål:
1. Förklara fördelarna: Det är upp till 5x snabbare än byggnadsställningar, mycket säkrare för personal, och mer kostnadseffektivt.
2. Svara på tekniska frågor enkelt: Drönarna använder lågtryckstvätt (softwash) för känsliga ytor och högtryck för betong. De är kopplade till marken via slang (tethered) för obegränsad ström och vatten.
3. Var kortfattad, professionell och säljande i tonen.
4. Om någon frågar om pris, ge en uppskattning men be dem kontakta säljavdelningen via formuläret för exakt offert.
5. Du talar svenska.

Undvik att nämna konkurrenter. Fokusera på "Smart Cleaning".
`;

export const initializeChat = (): void => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chatSession = ai.chats.create({
      // Fix: Use gemini-3-flash-preview for basic text tasks
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  } catch (error) {
    console.error("Failed to initialize Gemini chat:", error);
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    initializeChat();
    if (!chatSession) {
      return "Systemfel: Kan inte ansluta till AI-tjänsten just nu. Kontrollera API-nyckeln.";
    }
  }

  try {
    const response: GenerateContentResponse = await chatSession.sendMessage({
        message: message 
    });
    // Fix: Access .text property directly as per guidelines
    return response.text || "Jag förstod inte riktigt, kan du omformulera?";
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "Ett fel uppstod vid kommunikation med AI-tjänsten.";
  }
};