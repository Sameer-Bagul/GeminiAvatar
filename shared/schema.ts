import { z } from "zod";

// Emotion Types
export const emotionTypes = ["neutral", "happy", "sad", "angry", "surprised"] as const;
export type EmotionType = typeof emotionTypes[number];

// Animation Types
export const animationTypes = [
  "idle",
  "wave",
  "point",
  "nod",
  "shake_head",
  "breathing",
  "look_left",
  "look_right",
  "look_up",
  "look_down"
] as const;
export type AnimationType = typeof animationTypes[number];

// Chat Message Schema
export const chatMessageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  timestamp: z.number(),
  emotion: z.enum(emotionTypes).optional(),
  suggestedAnimation: z.enum(animationTypes).optional(),
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;

export const insertChatMessageSchema = chatMessageSchema.omit({ id: true, timestamp: true });
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;

// Emotion State Schema
export const emotionStateSchema = z.object({
  emotion: z.enum(emotionTypes),
  intensity: z.number().min(0).max(1).default(1),
  timestamp: z.number(),
});

export type EmotionState = z.infer<typeof emotionStateSchema>;

export const setEmotionSchema = emotionStateSchema.omit({ timestamp: true });
export type SetEmotion = z.infer<typeof setEmotionSchema>;

// Animation Event Schema
export const animationEventSchema = z.object({
  id: z.string(),
  type: z.enum(animationTypes),
  duration: z.number().optional(),
  intensity: z.number().min(0).max(1).default(1),
  timestamp: z.number(),
});

export type AnimationEvent = z.infer<typeof animationEventSchema>;

export const triggerAnimationSchema = animationEventSchema.omit({ id: true, timestamp: true });
export type TriggerAnimation = z.infer<typeof triggerAnimationSchema>;

// Chat Request/Response
export const chatRequestSchema = z.object({
  message: z.string().min(1),
  context: z.object({
    currentEmotion: z.enum(emotionTypes).optional(),
    recentAnimations: z.array(z.enum(animationTypes)).optional(),
  }).optional(),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

export const chatResponseSchema = z.object({
  message: z.string(),
  emotion: z.enum(emotionTypes).optional(),
  suggestedAnimation: z.enum(animationTypes).optional(),
});

export type ChatResponse = z.infer<typeof chatResponseSchema>;

// Blendshape Mapping (VRM standard blendshapes)
export interface BlendshapeMapping {
  // Emotions
  neutral: string[];
  happy: string[];
  sad: string[];
  angry: string[];
  surprised: string[];
  
  // Visemes for lip-sync (based on phonemes)
  viseme_aa: string[]; // "ah" sound
  viseme_E: string[];  // "eh" sound
  viseme_I: string[];  // "ee" sound
  viseme_O: string[];  // "oh" sound
  viseme_U: string[];  // "oo" sound
  viseme_PP: string[]; // "p", "b", "m" sounds
  viseme_FF: string[]; // "f", "v" sounds
  viseme_TH: string[]; // "th" sound
  viseme_DD: string[]; // "d", "t" sounds
  viseme_kk: string[]; // "k", "g" sounds
  viseme_CH: string[]; // "ch", "j" sounds
  viseme_SS: string[]; // "s", "z" sounds
  viseme_nn: string[]; // "n" sound
  viseme_RR: string[]; // "r" sound
  viseme_sil: string[]; // silence
}

// Standard VRM blendshape names mapping
export const defaultBlendshapeMapping: BlendshapeMapping = {
  neutral: ["neutral"],
  happy: ["happy", "joy"],
  sad: ["sad", "sorrow"],
  angry: ["angry", "angry"],
  surprised: ["surprised", "fun"],
  
  viseme_aa: ["aa", "a"],
  viseme_E: ["e", "E"],
  viseme_I: ["i", "I"],
  viseme_O: ["o", "O"],
  viseme_U: ["u", "U"],
  viseme_PP: ["PP"],
  viseme_FF: ["FF"],
  viseme_TH: ["TH"],
  viseme_DD: ["DD"],
  viseme_kk: ["kk"],
  viseme_CH: ["CH"],
  viseme_SS: ["SS"],
  viseme_nn: ["nn"],
  viseme_RR: ["RR"],
  viseme_sil: ["sil"],
};

// Bone names for procedural animation
export interface BoneNames {
  hips: string;
  spine: string;
  chest: string;
  neck: string;
  head: string;
  leftShoulder: string;
  leftUpperArm: string;
  leftLowerArm: string;
  leftHand: string;
  rightShoulder: string;
  rightUpperArm: string;
  rightLowerArm: string;
  rightHand: string;
  leftEye: string;
  rightEye: string;
}

// Default VRM humanoid bone names
export const defaultBoneNames: BoneNames = {
  hips: "hips",
  spine: "spine",
  chest: "chest",
  neck: "neck",
  head: "head",
  leftShoulder: "leftShoulder",
  leftUpperArm: "leftUpperArm",
  leftLowerArm: "leftLowerArm",
  leftHand: "leftHand",
  rightShoulder: "rightShoulder",
  rightUpperArm: "rightUpperArm",
  rightLowerArm: "rightLowerArm",
  rightHand: "rightHand",
  leftEye: "leftEye",
  rightEye: "rightEye",
};

// Avatar Status
export interface AvatarStatus {
  loaded: boolean;
  currentEmotion: EmotionType;
  currentAnimation: AnimationType;
  isAnimating: boolean;
  isSpeaking: boolean;
}
