import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type {
  ChatMessage,
  ChatRequest,
  ChatResponse,
  EmotionState,
  SetEmotion,
  AnimationEvent,
  TriggerAnimation,
  EmotionType,
  AnimationType,
} from "@shared/schema";

// Chat API
export function useMessages() {
  return useQuery<ChatMessage[]>({
    queryKey: ["/api/messages"],
  });
}

export function useSendMessage() {
  return useMutation({
    mutationFn: async (request: ChatRequest) => {
      return apiRequest<ChatResponse>("POST", "/api/chat", request);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
      queryClient.invalidateQueries({ queryKey: ["/api/emotion"] });
      queryClient.invalidateQueries({ queryKey: ["/api/animate/current"] });
    },
  });
}

export function useClearMessages() {
  return useMutation({
    mutationFn: async () => {
      return apiRequest("DELETE", "/api/messages");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
    },
  });
}

// Emotion API
export function useCurrentEmotion() {
  return useQuery<{ emotion: EmotionState; blendshapes: Record<string, number> }>({
    queryKey: ["/api/emotion"],
  });
}

export function useSetEmotion() {
  return useMutation({
    mutationFn: async (emotion: SetEmotion) => {
      return apiRequest<{ emotion: EmotionState; blendshapes: Record<string, number> }>(
        "POST",
        "/api/emotion",
        emotion
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/emotion"] });
    },
  });
}

// Animation API
export function useCurrentAnimation() {
  return useQuery<{
    event: AnimationEvent;
    animation: {
      type: AnimationType;
      duration: number;
      loop: boolean;
      keyframes: any[];
    };
  } | null>({
    queryKey: ["/api/animate/current"],
  });
}

export function useTriggerAnimation() {
  return useMutation({
    mutationFn: async (animation: TriggerAnimation) => {
      return apiRequest<{
        event: AnimationEvent;
        animation: {
          type: AnimationType;
          duration: number;
          loop: boolean;
          keyframes: any[];
        };
      }>("POST", "/api/animate", animation);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/animate/current"] });
      queryClient.invalidateQueries({ queryKey: ["/api/animate/recent"] });
    },
  });
}

export function useRecentAnimations(limit: number = 10) {
  return useQuery<AnimationEvent[]>({
    queryKey: ["/api/animate/recent", limit],
  });
}

// List APIs
export function useAvailableAnimations() {
  return useQuery<{ animations: readonly AnimationType[] }>({
    queryKey: ["/api/animations"],
  });
}

export function useAvailableEmotions() {
  return useQuery<{ emotions: readonly EmotionType[] }>({
    queryKey: ["/api/emotions"],
  });
}

// Emotion analysis
export function useAnalyzeEmotion() {
  return useMutation({
    mutationFn: async (text: string) => {
      return apiRequest<{ emotion: EmotionType }>("POST", "/api/analyze-emotion", {
        text,
      });
    },
  });
}
