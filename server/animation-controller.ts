import type { AnimationType, EmotionType } from "@shared/schema";

// Procedural animation definitions using bone rotations
// These are simple rotation keyframes that will be applied to VRM bones

export interface BoneRotation {
  bone: string;
  x: number; // rotation in radians
  y: number;
  z: number;
}

export interface AnimationKeyframe {
  time: number; // time in seconds
  rotations: BoneRotation[];
}

export interface ProceduralAnimation {
  type: AnimationType;
  duration: number; // total duration in seconds
  loop: boolean;
  keyframes: AnimationKeyframe[];
}

// Define procedural animations for each animation type
export const proceduralAnimations: Record<AnimationType, ProceduralAnimation> = {
  idle: {
    type: "idle",
    duration: 4,
    loop: true,
    keyframes: [
      {
        time: 0,
        rotations: [
          { bone: "spine", x: 0, y: 0, z: 0 },
          { bone: "head", x: 0, y: 0, z: 0 },
        ],
      },
      {
        time: 2,
        rotations: [
          { bone: "spine", x: 0.02, y: 0, z: 0 },
          { bone: "head", x: 0.03, y: 0, z: 0 },
        ],
      },
      {
        time: 4,
        rotations: [
          { bone: "spine", x: 0, y: 0, z: 0 },
          { bone: "head", x: 0, y: 0, z: 0 },
        ],
      },
    ],
  },

  breathing: {
    type: "breathing",
    duration: 3,
    loop: true,
    keyframes: [
      {
        time: 0,
        rotations: [
          { bone: "chest", x: 0, y: 0, z: 0 },
          { bone: "spine", x: 0, y: 0, z: 0 },
        ],
      },
      {
        time: 1.5,
        rotations: [
          { bone: "chest", x: 0.05, y: 0, z: 0 },
          { bone: "spine", x: 0.02, y: 0, z: 0 },
        ],
      },
      {
        time: 3,
        rotations: [
          { bone: "chest", x: 0, y: 0, z: 0 },
          { bone: "spine", x: 0, y: 0, z: 0 },
        ],
      },
    ],
  },

  wave: {
    type: "wave",
    duration: 2,
    loop: false,
    keyframes: [
      {
        time: 0,
        rotations: [
          { bone: "rightShoulder", x: 0, y: 0, z: 0 },
          { bone: "rightUpperArm", x: 0, y: 0, z: -0.5 },
          { bone: "rightLowerArm", x: 0, y: 0, z: -0.3 },
          { bone: "rightHand", x: 0, y: 0, z: 0 },
        ],
      },
      {
        time: 0.5,
        rotations: [
          { bone: "rightShoulder", x: 0, y: 0, z: 0.3 },
          { bone: "rightUpperArm", x: 0, y: 0, z: -1.2 },
          { bone: "rightLowerArm", x: 0, y: 0, z: -0.8 },
          { bone: "rightHand", x: 0.2, y: 0, z: 0.3 },
        ],
      },
      {
        time: 1,
        rotations: [
          { bone: "rightShoulder", x: 0, y: 0, z: 0.3 },
          { bone: "rightUpperArm", x: 0, y: 0, z: -1.2 },
          { bone: "rightLowerArm", x: 0, y: 0, z: -0.8 },
          { bone: "rightHand", x: -0.2, y: 0, z: -0.3 },
        ],
      },
      {
        time: 1.5,
        rotations: [
          { bone: "rightShoulder", x: 0, y: 0, z: 0.3 },
          { bone: "rightUpperArm", x: 0, y: 0, z: -1.2 },
          { bone: "rightLowerArm", x: 0, y: 0, z: -0.8 },
          { bone: "rightHand", x: 0.2, y: 0, z: 0.3 },
        ],
      },
      {
        time: 2,
        rotations: [
          { bone: "rightShoulder", x: 0, y: 0, z: 0 },
          { bone: "rightUpperArm", x: 0, y: 0, z: 0 },
          { bone: "rightLowerArm", x: 0, y: 0, z: 0 },
          { bone: "rightHand", x: 0, y: 0, z: 0 },
        ],
      },
    ],
  },

  point: {
    type: "point",
    duration: 1.5,
    loop: false,
    keyframes: [
      {
        time: 0,
        rotations: [
          { bone: "rightShoulder", x: 0, y: 0, z: 0 },
          { bone: "rightUpperArm", x: 0, y: 0.3, z: -0.8 },
          { bone: "rightLowerArm", x: 0, y: 0, z: -1.2 },
        ],
      },
      {
        time: 0.5,
        rotations: [
          { bone: "rightShoulder", x: 0, y: 0, z: 0.2 },
          { bone: "rightUpperArm", x: 0, y: 0.5, z: -1.0 },
          { bone: "rightLowerArm", x: 0, y: 0, z: -1.5 },
        ],
      },
      {
        time: 1.5,
        rotations: [
          { bone: "rightShoulder", x: 0, y: 0, z: 0 },
          { bone: "rightUpperArm", x: 0, y: 0, z: 0 },
          { bone: "rightLowerArm", x: 0, y: 0, z: 0 },
        ],
      },
    ],
  },

  nod: {
    type: "nod",
    duration: 1.2,
    loop: false,
    keyframes: [
      {
        time: 0,
        rotations: [{ bone: "head", x: 0, y: 0, z: 0 }],
      },
      {
        time: 0.3,
        rotations: [{ bone: "head", x: 0.3, y: 0, z: 0 }],
      },
      {
        time: 0.6,
        rotations: [{ bone: "head", x: -0.1, y: 0, z: 0 }],
      },
      {
        time: 0.9,
        rotations: [{ bone: "head", x: 0.3, y: 0, z: 0 }],
      },
      {
        time: 1.2,
        rotations: [{ bone: "head", x: 0, y: 0, z: 0 }],
      },
    ],
  },

  shake_head: {
    type: "shake_head",
    duration: 1.2,
    loop: false,
    keyframes: [
      {
        time: 0,
        rotations: [{ bone: "head", x: 0, y: 0, z: 0 }],
      },
      {
        time: 0.3,
        rotations: [{ bone: "head", x: 0, y: -0.4, z: 0 }],
      },
      {
        time: 0.6,
        rotations: [{ bone: "head", x: 0, y: 0.4, z: 0 }],
      },
      {
        time: 0.9,
        rotations: [{ bone: "head", x: 0, y: -0.4, z: 0 }],
      },
      {
        time: 1.2,
        rotations: [{ bone: "head", x: 0, y: 0, z: 0 }],
      },
    ],
  },

  look_left: {
    type: "look_left",
    duration: 1,
    loop: false,
    keyframes: [
      {
        time: 0,
        rotations: [
          { bone: "head", x: 0, y: 0, z: 0 },
          { bone: "neck", x: 0, y: 0, z: 0 },
        ],
      },
      {
        time: 0.5,
        rotations: [
          { bone: "head", x: 0, y: -0.6, z: 0 },
          { bone: "neck", x: 0, y: -0.3, z: 0 },
        ],
      },
      {
        time: 1,
        rotations: [
          { bone: "head", x: 0, y: 0, z: 0 },
          { bone: "neck", x: 0, y: 0, z: 0 },
        ],
      },
    ],
  },

  look_right: {
    type: "look_right",
    duration: 1,
    loop: false,
    keyframes: [
      {
        time: 0,
        rotations: [
          { bone: "head", x: 0, y: 0, z: 0 },
          { bone: "neck", x: 0, y: 0, z: 0 },
        ],
      },
      {
        time: 0.5,
        rotations: [
          { bone: "head", x: 0, y: 0.6, z: 0 },
          { bone: "neck", x: 0, y: 0.3, z: 0 },
        ],
      },
      {
        time: 1,
        rotations: [
          { bone: "head", x: 0, y: 0, z: 0 },
          { bone: "neck", x: 0, y: 0, z: 0 },
        ],
      },
    ],
  },

  look_up: {
    type: "look_up",
    duration: 1,
    loop: false,
    keyframes: [
      {
        time: 0,
        rotations: [{ bone: "head", x: 0, y: 0, z: 0 }],
      },
      {
        time: 0.5,
        rotations: [{ bone: "head", x: -0.4, y: 0, z: 0 }],
      },
      {
        time: 1,
        rotations: [{ bone: "head", x: 0, y: 0, z: 0 }],
      },
    ],
  },

  look_down: {
    type: "look_down",
    duration: 1,
    loop: false,
    keyframes: [
      {
        time: 0,
        rotations: [{ bone: "head", x: 0, y: 0, z: 0 }],
      },
      {
        time: 0.5,
        rotations: [{ bone: "head", x: 0.4, y: 0, z: 0 }],
      },
      {
        time: 1,
        rotations: [{ bone: "head", x: 0, y: 0, z: 0 }],
      },
    ],
  },
};

// Blendshape weights for emotions (0-1 range)
export interface EmotionBlendshapes {
  [key: string]: number;
}

export const emotionBlendshapes: Record<EmotionType, EmotionBlendshapes> = {
  neutral: {
    neutral: 1.0,
    happy: 0,
    sad: 0,
    angry: 0,
    surprised: 0,
  },
  happy: {
    neutral: 0,
    happy: 1.0,
    joy: 0.8,
    sad: 0,
    angry: 0,
    surprised: 0,
  },
  sad: {
    neutral: 0,
    happy: 0,
    sad: 1.0,
    sorrow: 0.8,
    angry: 0,
    surprised: 0,
  },
  angry: {
    neutral: 0,
    happy: 0,
    sad: 0,
    angry: 1.0,
    surprised: 0,
  },
  surprised: {
    neutral: 0,
    happy: 0,
    sad: 0,
    angry: 0,
    surprised: 1.0,
    fun: 0.6,
  },
};

// Phoneme to viseme mapping for lip-sync
export const phonemeToViseme: Record<string, string> = {
  // Vowels
  aa: "viseme_aa",
  ae: "viseme_aa",
  ah: "viseme_aa",
  ao: "viseme_O",
  aw: "viseme_O",
  ax: "viseme_aa",
  ay: "viseme_E",
  eh: "viseme_E",
  er: "viseme_RR",
  ey: "viseme_E",
  ih: "viseme_I",
  iy: "viseme_I",
  ow: "viseme_O",
  oy: "viseme_O",
  uh: "viseme_U",
  uw: "viseme_U",

  // Consonants
  b: "viseme_PP",
  p: "viseme_PP",
  m: "viseme_PP",
  f: "viseme_FF",
  v: "viseme_FF",
  th: "viseme_TH",
  dh: "viseme_TH",
  t: "viseme_DD",
  d: "viseme_DD",
  n: "viseme_nn",
  l: "viseme_DD",
  r: "viseme_RR",
  s: "viseme_SS",
  z: "viseme_SS",
  sh: "viseme_CH",
  zh: "viseme_CH",
  ch: "viseme_CH",
  jh: "viseme_CH",
  k: "viseme_kk",
  g: "viseme_kk",
  ng: "viseme_kk",
  w: "viseme_U",
  y: "viseme_I",
  h: "viseme_aa",

  // Silence
  sil: "viseme_sil",
  sp: "viseme_sil",
};

export function getAnimationData(type: AnimationType): ProceduralAnimation {
  return proceduralAnimations[type];
}

export function getEmotionBlendshapes(emotion: EmotionType): EmotionBlendshapes {
  return emotionBlendshapes[emotion];
}

export function getVisemeForPhoneme(phoneme: string): string {
  return phonemeToViseme[phoneme.toLowerCase()] || "viseme_sil";
}
