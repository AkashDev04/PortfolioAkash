import * as THREE from 'three';
import { DRACOLoader, GLTF, GLTFLoader } from 'three-stdlib';

// Public assets are not fingerprinted by Vite. Change the version when the GLB changes.
export const MODEL_URL = '/models/character.glb?v=adaptive-v5';

export function disposeCharacter(root: THREE.Object3D) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();
  root.traverse(object => {
    if (!(object instanceof THREE.Mesh)) return;
    geometries.add(object.geometry);
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
      materials.add(material);
      for (const value of Object.values(material)) if (value instanceof THREE.Texture) textures.add(value);
    }
    if (object instanceof THREE.SkinnedMesh) object.skeleton.dispose();
  });
  geometries.forEach(g => g.dispose());
  materials.forEach(m => m.dispose());
  textures.forEach(t => t.dispose());
}

export default function setCharacter() {
  const loader = new GLTFLoader();
  const draco = new DRACOLoader();
  // This original GLB is not Draco-compressed; retain the decoder for compatible future assets.
  draco.setDecoderPath('/draco/');
  draco.setDecoderConfig({ type: 'js' });
  loader.setDRACOLoader(draco);
  const controller = new AbortController();

  async function loadCharacter(): Promise<GLTF> {
    try {
      const response = await fetch(MODEL_URL, { signal: controller.signal });
      if (!response.ok) throw new Error(`Avatar HTTP ${response.status}`);
      const buffer = await response.arrayBuffer();
      if (buffer.byteLength < 12 || new DataView(buffer).getUint32(0, true) !== 0x46546c67) {
        throw new Error('Invalid GLB asset: expected glTF binary magic. Check Git LFS, asset paths and cache.');
      }
      const gltf = await new Promise<GLTF>((resolve, reject) => loader.parse(buffer, '/models/', resolve, reject));
      if (controller.signal.aborted) {
        disposeCharacter(gltf.scene);
        throw new Error('Avatar load cancelled');
      }
      gltf.scene.traverse(object => {
        if (!(object instanceof THREE.Mesh)) return;
        object.castShadow = false;
        object.receiveShadow = false;
        // Animated skin bounds can be inaccurate; do not cull individual moving body parts.
        object.frustumCulled = !(object instanceof THREE.SkinnedMesh);
        for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
          material.precision = 'mediump';
        }
      });
      const shirt = gltf.scene.getObjectByName('BODYSHIRT') || gltf.scene.getObjectByName('BODY.SHIRT');
      const replacedMaterials = new Set<THREE.Material>();
      shirt?.traverse(object => {
        if (object instanceof THREE.Mesh && object.material instanceof THREE.MeshStandardMaterial) {
          const original = object.material;
          const material = original.clone();
          material.color.multiply(new THREE.Color('#c5b6e8'));
          material.roughness = Math.max(0.65, material.roughness);
          object.material = material;
          replacedMaterials.add(original);
        }
      });
      gltf.scene.traverse(object => {
        if (object instanceof THREE.Mesh) {
          for (const material of Array.isArray(object.material) ? object.material : [object.material]) replacedMaterials.delete(material);
        }
      });
      replacedMaterials.forEach(material => material.dispose());
      for (const name of ['footR', 'footL']) {
        const foot = gltf.scene.getObjectByName(name);
        if (foot) foot.position.y = 3.36;
      }
      return gltf;
    } finally {
      draco.dispose();
    }
  }
  return { loadCharacter, abort: () => controller.abort() };
}
