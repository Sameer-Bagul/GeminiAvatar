import * as THREE from "three";
import type { VRM } from "@pixiv/three-vrm";
import type { AnimationType, EmotionType } from "@shared/schema";

interface BoneRotation {
  bone: string;
  x: number;
  y: number;
  z: number;
}

interface AnimationKeyframe {
  time: number;
  rotations: BoneRotation[];
}

interface ProceduralAnimation {
  type: AnimationType;
  duration: number;
  loop: boolean;
  keyframes: AnimationKeyframe[];
}

export class AnimationEngine {
  private vrm: VRM;
  private clock: THREE.Clock;
  private currentAnimation: ProceduralAnimation | null = null;
  private animationStartTime: number = 0;
  private isPlaying: boolean = false;
  private initialRotations: Map<string, THREE.Euler> = new Map();

  constructor(vrm: VRM) {
    this.vrm = vrm;
    this.clock = new THREE.Clock();
    this.saveInitialRotations();
  }

  private saveInitialRotations() {
    // Save initial bone rotations for resetting
    const humanoid = this.vrm.humanoid;
    if (!humanoid) return;

    const boneNames = [
      "hips",
      "spine",
      "chest",
      "neck",
      "head",
      "leftShoulder",
      "leftUpperArm",
      "leftLowerArm",
      "leftHand",
      "rightShoulder",
      "rightUpperArm",
      "rightLowerArm",
      "rightHand",
    ];

    for (const boneName of boneNames) {
      const bone = humanoid.getRawBoneNode(boneName as any);
      if (bone) {
        this.initialRotations.set(boneName, bone.rotation.clone());
      }
    }
  }

  playAnimation(animation: ProceduralAnimation) {
    this.currentAnimation = animation;
    this.animationStartTime = this.clock.getElapsedTime();
    this.isPlaying = true;
  }

  stopAnimation() {
    this.currentAnimation = null;
    this.isPlaying = false;
    this.resetToInitialPose();
  }

  private resetToInitialPose() {
    const humanoid = this.vrm.humanoid;
    if (!humanoid) return;

    this.initialRotations.forEach((rotation, boneName) => {
      const bone = humanoid.getRawBoneNode(boneName as any);
      if (bone) {
        bone.rotation.copy(rotation);
      }
    });
  }

  update() {
    if (!this.isPlaying || !this.currentAnimation) return;

    const humanoid = this.vrm.humanoid;
    if (!humanoid) return;

    const elapsedTime = this.clock.getElapsedTime() - this.animationStartTime;
    const { duration, loop, keyframes } = this.currentAnimation;

    let animationTime = elapsedTime;

    if (loop) {
      animationTime = elapsedTime % duration;
    } else if (elapsedTime >= duration) {
      this.stopAnimation();
      return;
    }

    // Find the current and next keyframes
    let currentKeyframe = keyframes[0];
    let nextKeyframe = keyframes[0];

    for (let i = 0; i < keyframes.length - 1; i++) {
      if (
        animationTime >= keyframes[i].time &&
        animationTime < keyframes[i + 1].time
      ) {
        currentKeyframe = keyframes[i];
        nextKeyframe = keyframes[i + 1];
        break;
      }
    }

    if (animationTime >= keyframes[keyframes.length - 1].time) {
      currentKeyframe = keyframes[keyframes.length - 1];
      nextKeyframe = keyframes[keyframes.length - 1];
    }

    // Calculate interpolation factor
    const timeDelta = nextKeyframe.time - currentKeyframe.time;
    const t =
      timeDelta > 0
        ? (animationTime - currentKeyframe.time) / timeDelta
        : 0;

    // Apply interpolated rotations
    for (const currentRot of currentKeyframe.rotations) {
      const nextRot = nextKeyframe.rotations.find(
        (r) => r.bone === currentRot.bone
      );
      if (!nextRot) continue;

      const bone = humanoid.getRawBoneNode(currentRot.bone as any);
      if (!bone) continue;

      // Interpolate rotation
      const x = THREE.MathUtils.lerp(currentRot.x, nextRot.x, t);
      const y = THREE.MathUtils.lerp(currentRot.y, nextRot.y, t);
      const z = THREE.MathUtils.lerp(currentRot.z, nextRot.z, t);

      bone.rotation.set(x, y, z);
    }
  }

  setEmotion(emotion: EmotionType, blendshapes: Record<string, number>) {
    const expressionManager = this.vrm.expressionManager;
    if (!expressionManager) return;

    // Apply blendshape weights
    for (const [shapeName, weight] of Object.entries(blendshapes)) {
      try {
        expressionManager.setValue(shapeName, weight);
      } catch (error) {
        // Blendshape might not exist in this VRM model, ignore
      }
    }
  }

  dispose() {
    this.stopAnimation();
  }
}
