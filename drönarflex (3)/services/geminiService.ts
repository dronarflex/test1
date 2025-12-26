import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Message } from '../types';

let chatSession: Chat | null = null;

const SYSTEM_INSTRUCTION = `
Du är en teknisk specialist och AI-assistent för "Drönarflex".
Drönarflex är ett företag som använder drönare för fasadtvätt.

Dina mål:
1. Förklara tekniska specifikationer: Softwash (lågtryck), ultrarent vatten för fönster, batteridrift (ej tethered), Maxhöjd ca 50-80 meter.
2. Säkerhetsfokus: Inga personer på hög höjd. ISO-standarder.
3. Tonläge: Kortfattat, professionellt, "Tech-focused" men hjälpsamt. Som en ingenjör som pratar med en kund.
4. Prisfrågor: Vi skräddarsyr offerter baserat på yta och smutsgrad. Be kunden använda formuläret.
5. Du talar svenska.

Undvik säljklyschor. Håll dig till fakta och effektivitet.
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
      return "Systemfel: Anslutning till AI-modul nere.";
    }
  }

  try {
    const response: GenerateContentResponse = await chatSession.sendMessage({
        message: message 
    });
    // Fix: Access .text property directly as per guidelines
    return response.text || "Ingen data mottagen.";
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "Kommunikationsfel vid dataöverföring.";
  }
};