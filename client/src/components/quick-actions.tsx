import { Button } from "@/components/ui/button";
import { Hand, MapPin, RotateCcw, Play } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { AnimationType } from "@shared/schema";

interface QuickActionsProps {
  onTriggerAnimation: (animation: AnimationType) => void;
  disabled?: boolean;
}

const quickActions = [
  { type: "wave" as AnimationType, icon: Hand, label: "Wave" },
  { type: "point" as AnimationType, icon: MapPin, label: "Point" },
  { type: "nod" as AnimationType, icon: Play, label: "Nod" },
  { type: "idle" as AnimationType, icon: RotateCcw, label: "Reset to Idle" },
];

export function QuickActions({ onTriggerAnimation, disabled }: QuickActionsProps) {
  return (
    <div 
      className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
      data-testid="bar-quick-actions"
    >
      <div className="flex gap-2 px-4 py-2 rounded-full bg-card/80 backdrop-blur-md border border-border shadow-lg">
        {quickActions.map(({ type, icon: Icon, label }) => (
          <Tooltip key={type}>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onTriggerAnimation(type)}
                disabled={disabled}
                className="h-10 w-10 hover-elevate active-elevate-2"
                data-testid={`button-quick-${type}`}
              >
                <Icon className="h-5 w-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{label}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </div>
  );
}
