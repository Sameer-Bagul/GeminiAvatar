import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { chatWithAvatar, analyzeEmotion } from "./gemini";
import { getAnimationData, getEmotionBlendshapes } from "./animation-controller";
import {
  chatRequestSchema,
  setEmotionSchema,
  triggerAnimationSchema,
  emotionTypes,
  animationTypes,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // POST /api/chat - Chat with the AI avatar
  app.post("/api/chat", async (req, res) => {
    try {
      const parseResult = chatRequestSchema.safeParse(req.body);
      if (!parseResult.success) {
        res.status(400).json({ error: "Invalid request data", details: parseResult.error });
        return;
      }
      const { message, context } = parseResult.data;

      // Save user message
      await storage.addChatMessage({
        role: "user",
        content: message,
      });

      // Get current avatar state for context
      const currentEmotion = await storage.getCurrentEmotion();
      const recentAnimations = await storage.getRecentAnimations(3);

      // Chat with Gemini AI
      const response = await chatWithAvatar(message, {
        currentEmotion: context?.currentEmotion || currentEmotion.emotion,
        recentAnimations:
          context?.recentAnimations ||
          recentAnimations.map((a) => a.type),
      });

      // Save AI response
      const aiMessage = await storage.addChatMessage({
        role: "assistant",
        content: response.message,
        emotion: response.emotion,
        suggestedAnimation: response.suggestedAnimation,
      });

      // Update emotion if suggested
      if (response.emotion) {
        await storage.setEmotion({
          emotion: response.emotion,
          intensity: 1,
        });
      }

      // Trigger animation if suggested
      if (response.suggestedAnimation) {
        await storage.addAnimationEvent({
          type: response.suggestedAnimation,
          intensity: 1,
        });
      }

      res.json({
        message: aiMessage,
        emotion: response.emotion,
        suggestedAnimation: response.suggestedAnimation,
      });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ error: "Failed to process chat message" });
    }
  });

  // GET /api/messages - Get chat history
  app.get("/api/messages", async (req, res) => {
    try {
      const messages = await storage.getChatMessages();
      res.json(messages);
    } catch (error) {
      console.error("Get messages error:", error);
      res.status(500).json({ error: "Failed to get messages" });
    }
  });

  // DELETE /api/messages - Clear chat history
  app.delete("/api/messages", async (req, res) => {
    try {
      await storage.clearChatHistory();
      res.json({ success: true });
    } catch (error) {
      console.error("Clear messages error:", error);
      res.status(500).json({ error: "Failed to clear messages" });
    }
  });

  // POST /api/emotion - Set avatar emotion
  app.post("/api/emotion", async (req, res) => {
    try {
      const validatedEmotion = setEmotionSchema.parse(req.body);
      const emotionState = await storage.setEmotion(validatedEmotion);

      // Get blendshape weights for this emotion
      const blendshapes = getEmotionBlendshapes(validatedEmotion.emotion);

      res.json({
        emotion: emotionState,
        blendshapes,
      });
    } catch (error) {
      console.error("Set emotion error:", error);
      res.status(400).json({ error: "Invalid emotion data" });
    }
  });

  // GET /api/emotion - Get current emotion
  app.get("/api/emotion", async (req, res) => {
    try {
      const emotion = await storage.getCurrentEmotion();
      const blendshapes = getEmotionBlendshapes(emotion.emotion);
      res.json({
        emotion,
        blendshapes,
      });
    } catch (error) {
      console.error("Get emotion error:", error);
      res.status(500).json({ error: "Failed to get emotion" });
    }
  });

  // POST /api/animate - Trigger an animation
  app.post("/api/animate", async (req, res) => {
    try {
      const validatedAnimation = triggerAnimationSchema.parse(req.body);
      const animationEvent = await storage.addAnimationEvent(validatedAnimation);

      // Get procedural animation data
      const animationData = getAnimationData(validatedAnimation.type);

      res.json({
        event: animationEvent,
        animation: animationData,
      });
    } catch (error) {
      console.error("Trigger animation error:", error);
      res.status(400).json({ error: "Invalid animation data" });
    }
  });

  // GET /api/animate/current - Get current animation
  app.get("/api/animate/current", async (req, res) => {
    try {
      const animation = await storage.getCurrentAnimation();
      if (!animation) {
        res.json(null);
        return;
      }

      const animationData = getAnimationData(animation.type);
      res.json({
        event: animation,
        animation: animationData,
      });
    } catch (error) {
      console.error("Get current animation error:", error);
      res.status(500).json({ error: "Failed to get current animation" });
    }
  });

  // GET /api/animate/recent - Get recent animations
  app.get("/api/animate/recent", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const animations = await storage.getRecentAnimations(limit);
      res.json(animations);
    } catch (error) {
      console.error("Get recent animations error:", error);
      res.status(500).json({ error: "Failed to get recent animations" });
    }
  });

  // POST /api/analyze-emotion - Analyze emotion from text
  app.post("/api/analyze-emotion", async (req, res) => {
    try {
      const { text } = req.body;
      if (!text || typeof text !== "string") {
        res.status(400).json({ error: "Text is required" });
        return;
      }

      const emotion = await analyzeEmotion(text);
      res.json({ emotion });
    } catch (error) {
      console.error("Analyze emotion error:", error);
      res.status(500).json({ error: "Failed to analyze emotion" });
    }
  });

  // GET /api/animations - Get list of available animations
  app.get("/api/animations", (req, res) => {
    res.json({
      animations: animationTypes,
    });
  });

  // GET /api/emotions - Get list of available emotions
  app.get("/api/emotions", (req, res) => {
    res.json({
      emotions: emotionTypes,
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
