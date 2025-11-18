import { Badge } from "@/components/ui/badge";
import { Smile, Frown, Meh, Angry, AlertCircle } from "lucide-react";
import type { EmotionType, AnimationType } from "@shared/schema";

interface StatusOverlayProps {
  emotion: EmotionType;
  animation: AnimationType;
  fps?: number;
  showFps?: boolean;
}

const emotionIcons = {
  neutral: Meh,
  happy: Smile,
  sad: Frown,
  angry: Angry,
  surprised: AlertCircle,
};

const emotionColors = {
  neutral: "bg-muted/80 text-muted-foreground",
  happy: "bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 border-yellow-500/30",
  sad: "bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30",
  angry: "bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30",
  surprised: "bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-500/30",
};

export function StatusOverlay({ emotion, animation, fps, showFps = false }: StatusOverlayProps) {
  const EmotionIcon = emotionIcons[emotion];
  
  return (
    <div className="absolute top-4 left-4 flex flex-col gap-2 z-10" data-testid="overlay-status">
      <Badge 
        variant="secondary" 
        className={`backdrop-blur-md ${emotionColors[emotion]} border px-3 py-1.5 gap-2`}
        data-testid={`badge-emotion-${emotion}`}
      >
        <EmotionIcon className="h-4 w-4" />
        <span className="text-sm font-medium capitalize">{emotion}</span>
      </Badge>
      
      <Badge 
        variant="secondary" 
        className="backdrop-blur-md bg-background/80 border px-3 py-1.5"
        data-testid="badge-animation"
      >
        <span className="text-xs font-mono">{animation.replace(/_/g, ' ').toUpperCase()}</span>
      </Badge>
      
      {showFps && fps !== undefined && (
        <Badge 
          variant="secondary" 
          className="backdrop-blur-md bg-background/80 border px-3 py-1.5"
          data-testid="badge-fps"
        >
          <span className="text-xs font-mono">{fps} FPS</span>
        </Badge>
      )}
    </div>
  );
}
