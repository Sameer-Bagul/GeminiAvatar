import { GoogleGenAI } from "@google/genai";
import type { EmotionType, AnimationType, ChatResponse } from "@shared/schema";

// DON'T DELETE THIS COMMENT
// Follow these instructions when using this blueprint:
// - Note that the newest Gemini model series is "gemini-2.5-flash" or gemini-2.5-pro"
//   - do not change this unless explicitly requested by the user

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

interface ConversationContext {
  currentEmotion?: EmotionType;
  recentAnimations?: AnimationType[];
}

export async function chatWithAvatar(
  message: string,
  context?: ConversationContext
): Promise<ChatResponse> {
  try {
    const systemPrompt = `You are a friendly AI avatar assistant. You can express emotions and perform gestures.
Your responses should be natural, helpful, and conversational.

Available emotions: neutral, happy, sad, angry, surprised
Available animations: wave, point, nod, shake_head, breathing, look_left, look_right, look_up, look_down, idle

Based on the conversation, suggest an appropriate emotion and animation.
Keep responses concise (2-3 sentences max) and engaging.

Current context:
- Current emotion: ${context?.currentEmotion || "neutral"}
- Recent animations: ${context?.recentAnimations?.join(", ") || "none"}

Respond with JSON in this format:
{
  "message": "your response text",
  "emotion": "suggested emotion (optional)",
  "suggestedAnimation": "suggested animation (optional)"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            message: { type: "string" },
            emotion: { type: "string" },
            suggestedAnimation: { type: "string" },
          },
          required: ["message"],
        },
      },
      contents: message,
    });

    const rawJson = response.text;

    if (rawJson) {
      const data = JSON.parse(rawJson);
      return {
        message: data.message,
        emotion: data.emotion as EmotionType | undefined,
        suggestedAnimation: data.suggestedAnimation as AnimationType | undefined,
      };
    } else {
      throw new Error("Empty response from model");
    }
  } catch (error) {
    console.error("Failed to chat with avatar:", error);
    return {
      message: "I'm having trouble connecting right now. Please try again!",
      emotion: "neutral",
    };
  }
}

export async function analyzeEmotion(text: string): Promise<EmotionType> {
  try {
    const systemPrompt = `Analyze the emotional tone of the text and classify it into one of these emotions:
- neutral: calm, informational, no strong emotion
- happy: positive, joyful, excited
- sad: disappointed, melancholic, down
- angry: frustrated, annoyed, upset
- surprised: shocked, amazed, unexpected

Respond with JSON containing only the emotion name.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            emotion: { type: "string" },
          },
          required: ["emotion"],
        },
      },
      contents: text,
    });

    const rawJson = response.text;

    if (rawJson) {
      const data = JSON.parse(rawJson);
      return (data.emotion as EmotionType) || "neutral";
    } else {
      return "neutral";
    }
  } catch (error) {
    console.error("Failed to analyze emotion:", error);
    return "neutral";
  }
}

export async function suggestAnimation(
  message: string,
  emotion: EmotionType
): Promise<AnimationType | undefined> {
  try {
    const systemPrompt = `Based on the message and emotion, suggest an appropriate animation:
- wave: greeting, goodbye, friendly gesture
- point: indicating something, directing attention
- nod: agreement, acknowledgment
- shake_head: disagreement, denial
- breathing: calm, idle state
- look_left/right/up/down: curiosity, searching, thinking
- idle: neutral, resting state

Respond with JSON containing the animation name or null if no specific animation fits.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            animation: { type: "string", nullable: true },
          },
        },
      },
      contents: `Message: ${message}\nEmotion: ${emotion}`,
    });

    const rawJson = response.text;

    if (rawJson) {
      const data = JSON.parse(rawJson);
      return data.animation as AnimationType | undefined;
    } else {
      return undefined;
    }
  } catch (error) {
    console.error("Failed to suggest animation:", error);
    return undefined;
  }
}
