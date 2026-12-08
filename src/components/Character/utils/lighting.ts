import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import { gsap } from "gsap";

const setLighting = (scene: THREE.Scene, lightweight = false) => {
  let disposed = false;
  const directionalLight = new THREE.DirectionalLight(0xc7a9ff, 0);
  directionalLight.intensity = 0;
  directionalLight.position.set(-0.47, -0.32, -1);
  directionalLight.castShadow = false;
  directionalLight.shadow.mapSize.width = 1024;
  directionalLight.shadow.mapSize.height = 1024;
  directionalLight.shadow.camera.near = 0.5;
  directionalLight.shadow.camera.far = 50;
  scene.add(directionalLight);

  const pointLight = new THREE.PointLight(0xc2a4ff, 0, 100, 3);
  pointLight.position.set(3, 12, 4);
  pointLight.castShadow = false;
  scene.add(pointLight);

  if (!lightweight) new RGBELoader()
    .setPath("/models/")
    .load("char_enviorment.hdr?v=adaptive-v5", function (texture) {
      if (disposed) { texture.dispose(); return; }
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      // Do not overwrite an already-started light transition.
      scene.environmentRotation.set(5.76, 85.85, 1);
    });

  if (!lightweight) scene.environmentIntensity = 0;
  if (lightweight) {
    scene.add(new THREE.HemisphereLight(0xf2e7ff, 0x655375, 1.35));
    directionalLight.intensity = 1.7;
  }
  function setPointLight(screenLight: any) {
    if (screenLight?.material?.opacity > 0.9) {
      pointLight.intensity = screenLight.material.emissiveIntensity * 20;
    } else {
      pointLight.intensity = 0;
    }
  }
  const fill = new THREE.DirectionalLight(0xffe5d6, 0);
  fill.position.set(2, 5, 7);
  scene.add(fill);
  const edge = new THREE.DirectionalLight(0xb087ff, 0);
  edge.position.set(-3, 5, -4);
  scene.add(edge);
  const duration = 2;
  const ease = "power2.inOut";
  if (lightweight) { fill.intensity = 0.85; edge.intensity = 1.1; }
  function turnOnLights() {
    if (disposed || lightweight) return;
    gsap.to(scene, {
      environmentIntensity: 0.74,
      duration: duration,
      ease: ease,
    });
    gsap.to(directionalLight, {
      intensity: 1,
      duration: duration,
      ease: ease,
    });
    gsap.to(fill, { intensity: 0.65, duration, ease });
    gsap.to(edge, { intensity: 1.0, duration, ease });
    gsap.to(".character-rim", {
      y: "55%",
      opacity: 1,
      delay: 0.2,
      duration: 2,
    });
  }

  function dispose() {
    disposed = true;
    gsap.killTweensOf([scene, directionalLight, fill, edge, '.character-rim']);
    scene.environment?.dispose();
    scene.environment = null;
  }
  return { setPointLight, turnOnLights, dispose };
};

export default setLighting;
