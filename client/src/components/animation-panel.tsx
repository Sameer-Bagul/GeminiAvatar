import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Hand,
  MapPin,
  RotateCcw,
  Wind,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Play,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { AnimationType } from "@shared/schema";

interface AnimationPanelProps {
  currentAnimation: AnimationType;
  onTriggerAnimation: (animation: AnimationType) => void;
  disabled?: boolean;
  error?: boolean;
}

const animationGroups = [
  {
    title: "Gestures",
    animations: [
      { type: "wave" as AnimationType, icon: Hand, label: "Wave" },
      { type: "point" as AnimationType, icon: MapPin, label: "Point" },
      { type: "nod" as AnimationType, icon: Play, label: "Nod" },
      { type: "shake_head" as AnimationType, icon: X, label: "Shake Head" },
    ],
  },
  {
    title: "Head Movement",
    animations: [
      { type: "look_left" as AnimationType, icon: ArrowLeft, label: "Look Left" },
      { type: "look_right" as AnimationType, icon: ArrowRight, label: "Look Right" },
      { type: "look_up" as AnimationType, icon: ArrowUp, label: "Look Up" },
      { type: "look_down" as AnimationType, icon: ArrowDown, label: "Look Down" },
    ],
  },
  {
    title: "Ambient",
    animations: [
      { type: "breathing" as AnimationType, icon: Wind, label: "Breathing" },
      { type: "idle" as AnimationType, icon: RotateCcw, label: "Idle" },
    ],
  },
];

export function AnimationPanel({ currentAnimation, onTriggerAnimation, disabled, error }: AnimationPanelProps) {
  return (
    <Card className="p-6" data-testid="panel-animation">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Animations</h3>
        {disabled && <span className="text-xs text-muted-foreground">Triggering...</span>}
        {error && <span className="text-xs text-destructive">Failed to trigger</span>}
      </div>
      <div className="space-y-6">
        {animationGroups.map((group, groupIndex) => (
          <div key={group.title}>
            {groupIndex > 0 && <Separator className="mb-4" />}
            <h4 className="text-sm font-semibold text-muted-foreground mb-2">
              {group.title}
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {group.animations.map(({ type, icon: Icon, label }) => (
                <Button
                  key={type}
                  variant="outline"
                  onClick={() => onTriggerAnimation(type)}
                  disabled={disabled}
                  className={cn(
                    "justify-start gap-2 hover-elevate active-elevate-2",
                    disabled && "opacity-50"
                  )}
                  data-testid={`button-animation-${type}`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm">{label}</span>
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
