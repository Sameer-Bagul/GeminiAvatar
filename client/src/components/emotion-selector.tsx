import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Smile, Frown, Meh, Angry, AlertCircle } from "lucide-react";
import type { EmotionType } from "@shared/schema";
import { cn } from "@/lib/utils";

interface EmotionSelectorProps {
  currentEmotion: EmotionType;
  onSelectEmotion: (emotion: EmotionType) => void;
  disabled?: boolean;
  error?: boolean;
}

const emotions: Array<{
  type: EmotionType;
  icon: typeof Smile;
  label: string;
  color: string;
}> = [
  { type: "neutral", icon: Meh, label: "Neutral", color: "text-muted-foreground" },
  { type: "happy", icon: Smile, label: "Happy", color: "text-yellow-600 dark:text-yellow-400" },
  { type: "sad", icon: Frown, label: "Sad", color: "text-blue-600 dark:text-blue-400" },
  { type: "angry", icon: Angry, label: "Angry", color: "text-red-600 dark:text-red-400" },
  { type: "surprised", icon: AlertCircle, label: "Surprised", color: "text-purple-600 dark:text-purple-400" },
];

export function EmotionSelector({ currentEmotion, onSelectEmotion, disabled, error }: EmotionSelectorProps) {
  return (
    <Card className="p-6" data-testid="panel-emotion-selector">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Emotions</h3>
        {disabled && <span className="text-xs text-muted-foreground">Updating...</span>}
        {error && <span className="text-xs text-destructive">Failed to update</span>}
      </div>
      <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {emotions.map(({ type, icon: Icon, label, color }) => (
          <Button
            key={type}
            variant={currentEmotion === type ? "default" : "outline"}
            onClick={() => onSelectEmotion(type)}
            disabled={disabled}
            className={cn(
              "h-auto flex-col gap-2 py-4 hover-elevate active-elevate-2",
              currentEmotion === type && "ring-2 ring-ring ring-offset-2",
              disabled && "opacity-50"
            )}
            data-testid={`button-emotion-${type}`}
          >
            <Icon className={cn("h-8 w-8", currentEmotion !== type && color)} />
            <span className="text-sm font-medium">{label}</span>
          </Button>
        ))}
      </div>
    </Card>
  );
}
