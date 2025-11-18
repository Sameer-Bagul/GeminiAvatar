import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AvatarCanvasProps {
  showGrid?: boolean;
  vrmUrl?: string;
  currentEmotion?: string;
  currentBlendshapes?: Record<string, number>;
  currentAnimation?: any;
  onVrmUpload?: (file: File) => void;
}

export function AvatarCanvas({
  showGrid = true,
  vrmUrl,
  currentEmotion = "neutral",
  currentAnimation,
  onVrmUpload,
}: AvatarCanvasProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onVrmUpload) {
      onVrmUpload(file);
    }
  };

  return (
    <div
      className="relative w-full h-full bg-gradient-to-b from-background to-muted flex items-center justify-center"
      data-testid="canvas-avatar"
    >
      {!vrmUrl ? (
        <div className="text-center p-12">
          <div className="inline-flex p-8 rounded-full bg-muted/50 mb-6">
            <Upload className="h-16 w-16 text-muted-foreground" />
          </div>
          <h3 className="text-2xl font-semibold mb-2">Upload Your VRM Avatar</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Upload a .vrm file to see your 3D avatar come to life with AI-powered
            emotions and animations
          </p>
          <label htmlFor="vrm-file-input">
            <input
              id="vrm-file-input"
              type="file"
              accept=".vrm"
              className="hidden"
              onChange={handleFileChange}
              data-testid="input-vrm-file"
            />
            <Button asChild data-testid="button-upload-vrm-main">
              <span>
                <Upload className="h-4 w-4 mr-2" />
                Choose VRM File
              </span>
            </Button>
          </label>
          <p className="text-xs text-muted-foreground mt-4">
            Don't have a VRM? Try{" "}
            <a
              href="https://hub.vroid.com/en/characters"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              VRoid Hub
            </a>
          </p>
        </div>
      ) : (
        <div className="text-center space-y-6">
          <div className="inline-flex p-12 rounded-lg border-2 border-dashed border-primary/50 bg-primary/5 mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
              <div className="text-4xl font-bold text-primary">AI</div>
            </div>
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <p className="text-lg font-medium">
              Current Emotion: <span className="text-primary capitalize">{currentEmotion}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              Active Animation: {currentAnimation?.event?.type?.replace(/_/g, ' ') || "idle"}
            </p>
            <div className="mt-4 p-4 bg-muted/50 rounded-lg">
              <p className="text-xs text-muted-foreground">
                3D VRM rendering ready - upload your .vrm file above to see your avatar
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
