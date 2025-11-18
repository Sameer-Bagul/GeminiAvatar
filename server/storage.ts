import type {
  ChatMessage,
  InsertChatMessage,
  EmotionState,
  SetEmotion,
  AnimationEvent,
  TriggerAnimation,
  EmotionType,
  AnimationType,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Chat messages
  getChatMessages(): Promise<ChatMessage[]>;
  addChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  clearChatHistory(): Promise<void>;

  // Avatar state
  getCurrentEmotion(): Promise<EmotionState>;
  setEmotion(emotion: SetEmotion): Promise<EmotionState>;
  getCurrentAnimation(): Promise<AnimationEvent | undefined>;
  addAnimationEvent(animation: TriggerAnimation): Promise<AnimationEvent>;
  getRecentAnimations(limit: number): Promise<AnimationEvent[]>;
}

export class MemStorage implements IStorage {
  private messages: Map<string, ChatMessage>;
  private currentEmotion: EmotionState;
  private animations: Map<string, AnimationEvent>;
  private animationOrder: string[];

  constructor() {
    this.messages = new Map();
    this.currentEmotion = {
      emotion: "neutral",
      intensity: 1,
      timestamp: Date.now(),
    };
    this.animations = new Map();
    this.animationOrder = [];
  }

  async getChatMessages(): Promise<ChatMessage[]> {
    return Array.from(this.messages.values()).sort(
      (a, b) => a.timestamp - b.timestamp
    );
  }

  async addChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = {
      ...insertMessage,
      id,
      timestamp: Date.now(),
    };
    this.messages.set(id, message);
    return message;
  }

  async clearChatHistory(): Promise<void> {
    this.messages.clear();
  }

  async getCurrentEmotion(): Promise<EmotionState> {
    return { ...this.currentEmotion };
  }

  async setEmotion(setEmotion: SetEmotion): Promise<EmotionState> {
    this.currentEmotion = {
      ...setEmotion,
      timestamp: Date.now(),
    };
    return { ...this.currentEmotion };
  }

  async getCurrentAnimation(): Promise<AnimationEvent | undefined> {
    if (this.animationOrder.length === 0) return undefined;
    const latestId = this.animationOrder[this.animationOrder.length - 1];
    return this.animations.get(latestId);
  }

  async addAnimationEvent(
    triggerAnimation: TriggerAnimation
  ): Promise<AnimationEvent> {
    const id = randomUUID();
    const animation: AnimationEvent = {
      ...triggerAnimation,
      id,
      timestamp: Date.now(),
    };
    this.animations.set(id, animation);
    this.animationOrder.push(id);

    // Keep only last 50 animations
    if (this.animationOrder.length > 50) {
      const removed = this.animationOrder.shift();
      if (removed) {
        this.animations.delete(removed);
      }
    }

    return animation;
  }

  async getRecentAnimations(limit: number): Promise<AnimationEvent[]> {
    const recentIds = this.animationOrder.slice(-limit);
    const animations = recentIds
      .map((id) => this.animations.get(id))
      .filter((anim): anim is AnimationEvent => anim !== undefined);
    return animations;
  }
}

export const storage = new MemStorage();
