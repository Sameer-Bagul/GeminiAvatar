import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Grid as DreiGrid } from "@react-three/drei";
import { Suspense, useEffect, useState, useRef } from "react";
import { VRM, VRMLoaderPlugin, VRMUtils } from "@pixiv/three-vrm";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

interface AvatarCanvasProps {
  showGrid?: boolean;
  vrmUrl?: string;
  currentEmotion?: string;
  currentBlendshapes?: Record<string, number>;
  currentAnimation?: any;
  onVrmUpload?: (file: File) => void;
}

function VRMModel({ 
  url, 
  blendshapes, 
  animation 
}: { 
  url: string; 
  blendshapes?: Record<string, number>; 
  animation?: any 
}) {
  const vrmRef = useRef<VRM | null>(null);
  const [error, setError] = useState<string | null>(null);
  const animationTime = useRef(0);

  useEffect(() => {
    const loader = new GLTFLoader();
    loader.register((parser) => new VRMLoaderPlugin(parser));

    loader.load(
      url,
      (gltf) => {
        const vrmModel = gltf.userData.vrm as VRM;
        if (vrmModel) {
          VRMUtils.rotateVRM0(vrmModel);
          
          // Cleanup old VRM if it exists
          if (vrmRef.current) {
            vrmRef.current.scene.traverse((obj) => {
              if (obj instanceof THREE.Mesh) {
                obj.geometry?.dispose();
                if (Array.isArray(obj.material)) {
                  obj.material.forEach(mat => mat.dispose());
                } else {
                  obj.material?.dispose();
                }
              }
            });
          }
          
          vrmRef.current = vrmModel;
          setError(null);
        }
      },
      undefined,
      (err) => {
        console.error("VRM load error:", err);
        setError("Failed to load VRM model");
      }
    );

    return () => {
      // Cleanup on unmount
      if (vrmRef.current) {
        vrmRef.current.scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry?.dispose();
            if (Array.isArray(obj.material)) {
              obj.material.forEach(mat => mat.dispose());
            } else {
              obj.material?.dispose();
            }
          }
        });
      }
    };
  }, [url]);

  // Animation loop
  useFrame((state, delta) => {
    const vrm = vrmRef.current;
    if (!vrm) return;

    animationTime.current += delta;

    // Update expressions/blendshapes
    const expressionManager = vrm.expressionManager;
    if (expressionManager && blendshapes) {
      // Reset all expressions first
      expressionManager.expressionMap.forEach((_, name) => {
        expressionManager.setValue(name, 0);
      });

      // Apply current blendshapes with smooth interpolation
      Object.entries(blendshapes).forEach(([name, targetValue]) => {
        try {
          const currentValue = expressionManager.getValue(name) || 0;
          const newValue = THREE.MathUtils.lerp(currentValue, targetValue, 0.1);
          expressionManager.setValue(name, newValue);
        } catch (e) {
          // Blendshape not found, skip
        }
      });
    }

    // Apply procedural animations if available
    if (animation?.animation?.boneRotations && vrm.humanoid) {
      const rotations = animation.animation.boneRotations;
      
      Object.entries(rotations).forEach(([boneName, rotation]: [string, any]) => {
        const bone = vrm.humanoid.getNormalizedBoneNode(boneName as any);
        if (bone && rotation) {
          // Apply rotation with some procedural variation
          const time = animationTime.current;
          bone.rotation.x = rotation.x + Math.sin(time * 2) * 0.05;
          bone.rotation.y = rotation.y + Math.cos(time * 1.5) * 0.05;
          bone.rotation.z = rotation.z;
        }
      });
    }

    // Update VRM systems
    vrm.update(delta);
  });

  if (error) {
    return null;
  }

  if (!vrmRef.current) {
    return null;
  }

  return <primitive object={vrmRef.current.scene} />;
}

function Scene({ 
  vrmUrl, 
  showGrid, 
  blendshapes, 
  animation 
}: {
  vrmUrl: string;
  showGrid: boolean;
  blendshapes?: Record<string, number>;
  animation?: any;
}) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <directionalLight position={[-10, 5, -5]} intensity={0.3} />
      
      <Suspense fallback={null}>
        <VRMModel url={vrmUrl} blendshapes={blendshapes} animation={animation} />
      </Suspense>
      
      {showGrid && <DreiGrid args={[10, 10]} />}
      <OrbitControls 
        enablePan={false}
        minDistance={1}
        maxDistance={5}
        target={[0, 1, 0]}
      />
    </>
  );
}

export function AvatarCanvas({
  showGrid = true,
  vrmUrl,
  currentEmotion = "neutral",
  currentBlendshapes,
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
        <div className="w-full h-full">
          <Canvas
            camera={{ position: [0, 1.5, 2.5], fov: 50 }}
            style={{ width: '100%', height: '100%' }}
          >
            <Scene 
              vrmUrl={vrmUrl} 
              showGrid={showGrid}
              blendshapes={currentBlendshapes}
              animation={currentAnimation}
            />
          </Canvas>
          
          <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm border rounded-lg p-3 space-y-1">
            <p className="text-sm font-medium">
              Emotion: <span className="text-primary capitalize">{currentEmotion}</span>
            </p>
            <p className="text-xs text-muted-foreground">
              Animation: {currentAnimation?.event?.type?.replace(/_/g, ' ') || "idle"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
