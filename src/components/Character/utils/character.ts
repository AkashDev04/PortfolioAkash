import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";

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
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const blobUrl = "/models/character.glb";

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            try { await renderer.compileAsync(character, camera, scene); } catch (error) { reject(error); return; }
            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                child.castShadow = false;
                child.receiveShadow = false;
                mesh.frustumCulled = true;
                if (mesh.material && !Array.isArray(mesh.material)) {
                  (mesh.material as THREE.ShaderMaterial).precision = 'mediump';
                }
              }
            });
            // Customize the existing rig without altering its skeleton or animation clips.
            const shirt = character.getObjectByName("BODYSHIRT") || character.getObjectByName("BODY.SHIRT");
            shirt?.traverse(object => {
              if (object instanceof THREE.Mesh && object.material instanceof THREE.MeshStandardMaterial) {
                const material = object.material.clone();
                material.color.multiply(new THREE.Color("#c5b6e8"));
                material.roughness = Math.max(0.65, material.roughness);
                object.material = material;
              }
            });
            resolve(gltf);
            for (const name of ["footR", "footL"]) { const foot = character.getObjectByName(name); if (foot) foot.position.y = 3.36; }
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
