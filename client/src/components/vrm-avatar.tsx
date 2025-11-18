import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { VRM, VRMLoaderPlugin } from "@pixiv/three-vrm";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { AnimationEngine } from "@/lib/animation-engine";
import type { EmotionType } from "@shared/schema";

interface VRMAvatarProps {
  vrmUrl?: string;
  currentEmotion?: EmotionType;
  currentBlendshapes?: Record<string, number>;
  currentAnimation?: any;
  onLoaded?: (vrm: VRM) => void;
}

export function VRMAvatar({
  vrmUrl,
  currentEmotion,
  currentBlendshapes,
  currentAnimation,
  onLoaded,
}: VRMAvatarProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [vrm, setVrm] = useState<VRM | null>(null);
  const [animationEngine, setAnimationEngine] = useState<AnimationEngine | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Load VRM model
  useEffect(() => {
    if (!vrmUrl) return;

    setIsLoading(true);
    const loader = new GLTFLoader();
    loader.register((parser) => new VRMLoaderPlugin(parser));

    loader.load(
      vrmUrl,
      (gltf) => {
        const loadedVrm = gltf.userData.vrm as VRM;
        
        // Position and scale
        loadedVrm.scene.position.set(0, 0, 0);
        
        setVrm(loadedVrm);
        const engine = new AnimationEngine(loadedVrm);
        setAnimationEngine(engine);
        setIsLoading(false);
        
        if (onLoaded) {
          onLoaded(loadedVrm);
        }
      },
      undefined,
      (error) => {
        console.error("Failed to load VRM:", error);
        setIsLoading(false);
      }
    );

    return () => {
      if (animationEngine) {
        animationEngine.dispose();
      }
      if (vrm) {
        vrm.scene.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.geometry?.dispose();
            if (Array.isArray(object.material)) {
              object.material.forEach((mat) => mat.dispose());
            } else {
              object.material?.dispose();
            }
          }
        });
      }
    };
  }, [vrmUrl]);

  // Update VRM in scene
  useEffect(() => {
    if (!vrm || !groupRef.current) return;

    groupRef.current.clear();
    groupRef.current.add(vrm.scene);
  }, [vrm]);

  // Update emotion
  useEffect(() => {
    if (!animationEngine || !currentEmotion || !currentBlendshapes) return;
    animationEngine.setEmotion(currentEmotion, currentBlendshapes);
  }, [animationEngine, currentEmotion, currentBlendshapes]);

  // Update animation
  useEffect(() => {
    if (!animationEngine || !currentAnimation) return;
    animationEngine.playAnimation(currentAnimation.animation);
  }, [animationEngine, currentAnimation]);

  // Animation loop
  useFrame((state, delta) => {
    if (!vrm) return;

    // Update VRM
    vrm.update(delta);

    // Update animation engine
    if (animationEngine) {
      animationEngine.update();
    }
  });

  return <group ref={groupRef} />;
}
