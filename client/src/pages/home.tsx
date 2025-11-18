import { useState, useEffect } from "react";
import { AvatarCanvas } from "@/components/avatar-canvas";
import { ChatInterface } from "@/components/chat-interface";
import { EmotionSelector } from "@/components/emotion-selector";
import { AnimationPanel } from "@/components/animation-panel";
import { StatusOverlay } from "@/components/status-overlay";
import { QuickActions } from "@/components/quick-actions";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings, MessageSquare, Sparkles, Palette, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import {
  useMessages,
  useSendMessage,
  useCurrentEmotion,
  useSetEmotion,
  useCurrentAnimation,
  useTriggerAnimation,
} from "@/hooks/use-avatar-api";
import type { EmotionType, AnimationType } from "@shared/schema";

export default function Home() {
  const [vrmUrl, setVrmUrl] = useState<string | undefined>(undefined);
  const [showGrid, setShowGrid] = useState(true);
  const [showFps, setShowFps] = useState(false);
  const { toast } = useToast();

  // API queries
  const { data: messages = [], isLoading: messagesLoading } = useMessages();
  const { data: emotionData } = useCurrentEmotion();
  const { data: animationData } = useCurrentAnimation();
  const sendMessage = useSendMessage();
  const setEmotion = useSetEmotion();
  const triggerAnimation = useTriggerAnimation();

  const currentEmotion = emotionData?.emotion.emotion || "neutral";
  const currentAnimation = animationData?.event.type || "idle";
  const currentBlendshapes = emotionData?.blendshapes;

  const handleSendMessage = async (message: string) => {
    try {
      await sendMessage.mutateAsync({
        message,
        context: {
          currentEmotion,
          recentAnimations: [currentAnimation],
        },
      });
    } catch (error: any) {
      const errorMessage = error?.response?.data?.error || error?.message || "Failed to send message";
      toast({
        title: "Chat Error",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleEmotionChange = async (emotion: EmotionType) => {
    try {
      await setEmotion.mutateAsync({
        emotion,
        intensity: 1,
      });
    } catch (error: any) {
      const errorMessage = error?.response?.data?.error || error?.message || "Failed to change emotion";
      toast({
        title: "Emotion Error",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleAnimationTrigger = async (animation: AnimationType) => {
    try {
      await triggerAnimation.mutateAsync({
        type: animation,
        intensity: 1,
      });
    } catch (error: any) {
      const errorMessage = error?.response?.data?.error || error?.message || "Failed to trigger animation";
      toast({
        title: "Animation Error",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const handleVrmUpload = (file: File) => {
    if (!file || !file.name.endsWith(".vrm")) {
      toast({
        title: "Invalid file",
        description: "Please upload a .vrm file",
        variant: "destructive",
      });
      return;
    }

    const url = URL.createObjectURL(file);
    setVrmUrl(url);
    toast({
      title: "VRM uploaded",
      description: "Your avatar file is ready. 3D rendering will be enabled in the next update!",
    });
  };

  const handleVrmUploadEvent = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleVrmUpload(file);
    }
    event.target.value = ""; // Clear input to allow re-upload
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-background">
      {/* Desktop Layout (lg and above) - Split Pane 60/40 */}
      <div className="hidden lg:flex h-full">
        {/* Left: 3D Viewport (60%) */}
        <div className="relative w-[60%] h-full">
          <AvatarCanvas
            showGrid={showGrid}
            vrmUrl={vrmUrl}
            currentEmotion={currentEmotion}
            currentBlendshapes={currentBlendshapes}
            currentAnimation={animationData}
            onVrmUpload={handleVrmUpload}
          />
          <StatusOverlay
            emotion={currentEmotion}
            animation={currentAnimation}
            fps={60}
            showFps={showFps}
          />
          <QuickActions
            onTriggerAnimation={handleAnimationTrigger}
            disabled={triggerAnimation.isPending}
          />
          
          {/* Settings overlay */}
          <div className="absolute top-4 right-4 z-10 flex gap-2">
            <label htmlFor="vrm-upload">
              <input
                id="vrm-upload"
                type="file"
                accept=".vrm"
                className="hidden"
                onChange={handleVrmUploadEvent}
                data-testid="input-vrm-upload"
              />
              <Button 
                size="icon" 
                variant="secondary"
                className="backdrop-blur-md bg-background/80 border"
                asChild
                data-testid="button-upload-vrm"
              >
                <span>
                  <Upload className="h-5 w-5" />
                </span>
              </Button>
            </label>
            
            <Sheet>
              <SheetTrigger asChild>
                <Button 
                  size="icon" 
                  variant="secondary"
                  className="backdrop-blur-md bg-background/80 border"
                  data-testid="button-settings"
                >
                  <Settings className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Settings</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 mt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Show Grid</span>
                    <Button
                      variant={showGrid ? "default" : "outline"}
                      size="sm"
                      onClick={() => setShowGrid(!showGrid)}
                      data-testid="toggle-grid"
                    >
                      {showGrid ? "On" : "Off"}
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Show FPS</span>
                    <Button
                      variant={showFps ? "default" : "outline"}
                      size="sm"
                      onClick={() => setShowFps(!showFps)}
                      data-testid="toggle-fps"
                    >
                      {showFps ? "On" : "Off"}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Right: Chat + Controls (40%) */}
        <div className="w-[40%] h-full flex flex-col">
          <div className="flex-1 overflow-hidden">
            <ChatInterface
              messages={messages}
              onSendMessage={handleSendMessage}
              isLoading={sendMessage.isPending}
            />
          </div>
          <div className="border-t border-border bg-background">
            <ScrollArea className="h-[300px]">
              <div className="p-4 space-y-4">
                <EmotionSelector
                  currentEmotion={currentEmotion}
                  onSelectEmotion={handleEmotionChange}
                  disabled={setEmotion.isPending}
                  error={setEmotion.isError}
                />
                <AnimationPanel
                  currentAnimation={currentAnimation}
                  onTriggerAnimation={handleAnimationTrigger}
                  disabled={triggerAnimation.isPending}
                  error={triggerAnimation.isError}
                />
              </div>
            </ScrollArea>
          </div>
        </div>
      </div>

      {/* Tablet Layout (md) - Stacked */}
      <div className="hidden md:flex lg:hidden flex-col h-full">
        <div className="relative h-[65vh] border-b border-border">
          <AvatarCanvas
            showGrid={showGrid}
            vrmUrl={vrmUrl}
            currentEmotion={currentEmotion}
            currentBlendshapes={currentBlendshapes}
            currentAnimation={animationData}
            onVrmUpload={handleVrmUpload}
          />
          <StatusOverlay
            emotion={currentEmotion}
            animation={currentAnimation}
            fps={60}
            showFps={showFps}
          />
          <QuickActions
            onTriggerAnimation={handleAnimationTrigger}
            disabled={triggerAnimation.isPending}
          />
          
          <div className="absolute top-4 right-4 z-10 flex gap-2">
            <label htmlFor="vrm-upload-tablet">
              <input
                id="vrm-upload-tablet"
                type="file"
                accept=".vrm"
                className="hidden"
                onChange={handleVrmUploadEvent}
              />
              <Button 
                size="icon" 
                variant="secondary"
                className="backdrop-blur-md bg-background/80 border"
                asChild
              >
                <span>
                  <Upload className="h-5 w-5" />
                </span>
              </Button>
            </label>
          </div>
        </div>
        <div className="flex-1 flex">
          <div className="flex-1">
            <ChatInterface
              messages={messages}
              onSendMessage={handleSendMessage}
              isLoading={sendMessage.isPending}
            />
          </div>
          <div className="w-80 border-l border-border bg-background overflow-y-auto">
            <div className="p-4 space-y-4">
              <EmotionSelector
                currentEmotion={currentEmotion}
                onSelectEmotion={handleEmotionChange}
                disabled={setEmotion.isPending}
                error={setEmotion.isError}
              />
              <AnimationPanel
                currentAnimation={currentAnimation}
                onTriggerAnimation={handleAnimationTrigger}
                disabled={triggerAnimation.isPending}
                error={triggerAnimation.isError}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout (< md) - Tabs */}
      <div className="md:hidden h-full flex flex-col">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">VRM AI Avatar</h1>
            <p className="text-sm text-muted-foreground">Interactive 3D Avatar</p>
          </div>
          <label htmlFor="vrm-upload-mobile">
            <input
              id="vrm-upload-mobile"
              type="file"
              accept=".vrm"
              className="hidden"
              onChange={handleVrmUploadEvent}
            />
            <Button 
              size="icon" 
              variant="secondary"
              asChild
            >
              <span>
                <Upload className="h-5 w-5" />
              </span>
            </Button>
          </label>
        </div>

        <Tabs defaultValue="avatar" className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-hidden">
            <TabsContent value="avatar" className="h-full m-0 relative">
              <AvatarCanvas
                showGrid={showGrid}
                vrmUrl={vrmUrl}
                currentEmotion={currentEmotion}
                currentBlendshapes={currentBlendshapes}
                currentAnimation={animationData}
              />
              <StatusOverlay
                emotion={currentEmotion}
                animation={currentAnimation}
                fps={60}
                showFps={showFps}
              />
              <QuickActions
                onTriggerAnimation={handleAnimationTrigger}
                disabled={triggerAnimation.isPending}
              />
            </TabsContent>

            <TabsContent value="chat" className="h-full m-0">
              <ChatInterface
                messages={messages}
                onSendMessage={handleSendMessage}
                isLoading={sendMessage.isPending}
              />
            </TabsContent>

            <TabsContent value="controls" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-6 space-y-4">
                  <EmotionSelector
                    currentEmotion={currentEmotion}
                    onSelectEmotion={handleEmotionChange}
                    disabled={setEmotion.isPending}
                    error={setEmotion.isError}
                  />
                  <AnimationPanel
                    currentAnimation={currentAnimation}
                    onTriggerAnimation={handleAnimationTrigger}
                    disabled={triggerAnimation.isPending}
                    error={triggerAnimation.isError}
                  />
                </div>
              </ScrollArea>
            </TabsContent>
          </div>

          {/* Fixed bottom tabs */}
          <TabsList className="w-full h-16 rounded-none grid grid-cols-3 border-t border-border">
            <TabsTrigger
              value="avatar"
              className="flex flex-col gap-1 h-full data-[state=active]:bg-muted"
              data-testid="tab-avatar"
            >
              <Sparkles className="h-5 w-5" />
              <span className="text-xs">Avatar</span>
            </TabsTrigger>
            <TabsTrigger
              value="chat"
              className="flex flex-col gap-1 h-full data-[state=active]:bg-muted"
              data-testid="tab-chat"
            >
              <MessageSquare className="h-5 w-5" />
              <span className="text-xs">Chat</span>
            </TabsTrigger>
            <TabsTrigger
              value="controls"
              className="flex flex-col gap-1 h-full data-[state=active]:bg-muted"
              data-testid="tab-controls"
            >
              <Palette className="h-5 w-5" />
              <span className="text-xs">Controls</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
}
