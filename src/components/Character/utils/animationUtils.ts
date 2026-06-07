import * as THREE from "three";
import { GLTF } from "three-stdlib";
import { eyebrowBoneNames, typingBoneNames } from "../../../data/boneData";

const setAnimations = (gltf: GLTF) => {
  const character = gltf.scene;
  const mixer = new THREE.AnimationMixer(character);
  const clips = gltf.animations || [];
  const findClip = (name: string) =>
    THREE.AnimationClip.findByName(clips, name) || null;
  const defaultClip = findDefaultAnimation(clips);

  if (clips.length) {
    const introClip = findClip("introAnimation");
    const introAction = introClip ? mixer.clipAction(introClip) : null;
    if (introAction) {
      introAction.setLoop(THREE.LoopOnce, 1);
      introAction.clampWhenFinished = true;
      introAction.play();
    }

    if (!introAction && defaultClip) {
      const defaultAction = mixer.clipAction(defaultClip);
      defaultAction.reset().fadeIn(0.3).play();
    }

    const clipNames = ["key1", "key2", "key5", "key6"];
    clipNames.forEach((name) => {
      const clip = findClip(name);
      if (clip) {
        const action = mixer.clipAction(clip);
        action.play();
        action.timeScale = 1.2;
      }
    });
    const typingAction = createBoneAction(
      gltf,
      mixer,
      "typing",
      typingBoneNames
    );
    if (typingAction) {
      typingAction.enabled = true;
      typingAction.play();
      typingAction.timeScale = 1.2;
    }
  }
  function startIntro() {
    const introClip = findClip("introAnimation");
    if (introClip) {
      const introAction = mixer.clipAction(introClip);
      introAction.clampWhenFinished = true;
      introAction.reset().play();
    } else if (defaultClip) {
      mixer.clipAction(defaultClip).reset().fadeIn(0.3).play();
    }

    const blink = findClip("Blink");
    if (blink) {
      setTimeout(() => {
        mixer.clipAction(blink).play().fadeIn(0.5);
      }, 2500);
    }
  }
  function hover(gltf: GLTF, hoverDiv: HTMLDivElement) {
    const eyeBrowUpAction = createBoneAction(
      gltf,
      mixer,
      "browup",
      eyebrowBoneNames
    );
    let isHovering = false;
    if (eyeBrowUpAction) {
      eyeBrowUpAction.setLoop(THREE.LoopOnce, 1);
      eyeBrowUpAction.clampWhenFinished = true;
      eyeBrowUpAction.enabled = true;
    }
    const onHoverFace = () => {
      if (eyeBrowUpAction && !isHovering) {
        isHovering = true;
        eyeBrowUpAction.reset();
        eyeBrowUpAction.enabled = true;
        eyeBrowUpAction.setEffectiveWeight(4);
        eyeBrowUpAction.fadeIn(0.5).play();
      }
    };
    const onLeaveFace = () => {
      if (eyeBrowUpAction && isHovering) {
        isHovering = false;
        eyeBrowUpAction.fadeOut(0.6);
      }
    };
    if (!hoverDiv) return;
    hoverDiv.addEventListener("mouseenter", onHoverFace);
    hoverDiv.addEventListener("mouseleave", onLeaveFace);
    return () => {
      hoverDiv.removeEventListener("mouseenter", onHoverFace);
      hoverDiv.removeEventListener("mouseleave", onLeaveFace);
    };
  }
  return { mixer, startIntro, hover };
};

const createBoneAction = (
  gltf: GLTF,
  mixer: THREE.AnimationMixer,
  clip: string,
  boneNames: string[]
): THREE.AnimationAction | null => {
  const AnimationClip = THREE.AnimationClip.findByName(gltf.animations, clip);
  if (!AnimationClip) {
    return null;
  }

  const filteredClip = filterAnimationTracks(AnimationClip, boneNames);
  if (!filteredClip.tracks.length) {
    return null;
  }

  return mixer.clipAction(filteredClip);
};

const filterAnimationTracks = (
  clip: THREE.AnimationClip,
  boneNames: string[]
): THREE.AnimationClip => {
  const filteredTracks = clip.tracks.filter((track) =>
    boneNames.some((boneName) => track.name.includes(boneName))
  );

  return new THREE.AnimationClip(
    clip.name + "_filtered",
    clip.duration,
    filteredTracks
  );
};

const findDefaultAnimation = (
  clips: THREE.AnimationClip[]
): THREE.AnimationClip | null => {
  const preferredWords = [
    "idle",
    "animation",
    "default",
    "breathing",
    "standing",
  ];
  return (
    clips.find((clip) =>
      preferredWords.some((word) => clip.name.toLowerCase().includes(word))
    ) ||
    clips[0] ||
    null
  );
};

export default setAnimations;
