import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

export const USE_AVATURN_MODEL = true;
const AVATURN_MODEL_PATH = "/models/avaturn-character.glb";
const AVATURN_TARGET_HEIGHT = 5.8;
const AVATURN_TARGET_CENTER_Y = 12.4;

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>((resolve, reject) => {
      const loadUrl = async () => {
        if (USE_AVATURN_MODEL) {
          return AVATURN_MODEL_PATH;
        }

        const encryptedBlob = await decryptFile(
          "/models/character.enc",
          "Character3D#@"
        );
        return URL.createObjectURL(new Blob([encryptedBlob]));
      };

      loadUrl()
        .then((modelUrl) => {
          let character: THREE.Object3D;
          loader.load(
            modelUrl,
            async (gltf) => {
              character = gltf.scene;
              if (USE_AVATURN_MODEL) {
                normalizeAvaturnCharacter(character);
              }
              console.log(
                "GLB animations:",
                gltf.animations.map((animation) => animation.name)
              );
              character.traverse((object) => {
                if (object.type === "Bone") {
                  console.log("Bone:", object.name);
                }
              });

              await renderer.compileAsync(character, camera, scene);
              character.traverse((child) => {
                if ((child as THREE.Mesh).isMesh) {
                  const mesh = child as THREE.Mesh;
                  mesh.castShadow = true;
                  mesh.receiveShadow = true;
                  mesh.frustumCulled = true;
                }
              });
              resolve(gltf);
              setCharTimeline(character, camera);
              setAllTimeline();

              const footR = character.getObjectByName("footR");
              const footL = character.getObjectByName("footL");
              if (footR) {
                footR.position.y = 3.36;
              }
              if (footL) {
                footL.position.y = 3.36;
              }
              if (!USE_AVATURN_MODEL) {
                URL.revokeObjectURL(modelUrl);
              }
              dracoLoader.dispose();
            },
            undefined,
            (error) => {
              console.error("Error loading GLTF model:", error);
              reject(error);
            }
          );
        })
        .catch((err) => {
          reject(err);
          console.error(err);
        });
    });
  };

  return { loadCharacter };
};

const normalizeAvaturnCharacter = (character: THREE.Object3D) => {
  const box = new THREE.Box3().setFromObject(character);
  if (box.isEmpty()) {
    return;
  }

  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  if (!size.y) {
    return;
  }

  const scale = AVATURN_TARGET_HEIGHT / size.y;
  character.scale.setScalar(scale);
  character.position.set(
    -center.x * scale,
    AVATURN_TARGET_CENTER_Y - center.y * scale,
    -center.z * scale
  );
};

export default setCharacter;
