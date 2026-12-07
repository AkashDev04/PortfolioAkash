import { useEffect, useRef } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize from "./utils/resizeUtils";
import { handleMouseMove, handleTouchEnd, handleHeadRotation, handleTouchMove } from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";
import { setCharTimeline } from "../utils/GsapScroll";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const { setLoading } = useLoading();
  useEffect(() => {
    const container = canvasDiv.current;
    if (!container) return;
    const scene = new THREE.Scene();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: window.devicePixelRatio < 2, powerPreference: "high-performance" });
    } catch {
      document.body.classList.add("avatar-unavailable");
      setLoading(100);
      return () => document.body.classList.remove("avatar-unavailable");
    }
    const { width, height } = container.getBoundingClientRect();
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);
    const camera = new THREE.PerspectiveCamera(14.5, width / height, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
    camera.updateProjectionMatrix();
    const clock = new THREE.Clock();
    const light = setLighting(scene);
    const progress = setProgress(setLoading);
    let disposed = false;
    let frame = 0;
    let introTimer: ReturnType<typeof setTimeout> | undefined;
    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer | undefined;
    let cleanupTimeline: (() => void) | undefined;
    let cleanupHover: (() => void) | undefined;
    const resize = () => handleResize(renderer, camera, canvasDiv);
    const { loadCharacter } = setCharacter(renderer, scene, camera);
    loadCharacter().then(gltf => {
      if (disposed || !gltf) return;
      const animations = setAnimations(gltf);
      if (hoverDivRef.current) cleanupHover = animations.hover(gltf, hoverDivRef.current);
      mixer = animations.mixer;
      scene.add(gltf.scene);
      container.classList.add("avatar-ready");
      headBone = gltf.scene.getObjectByName("spine006") || null;
      screenLight = gltf.scene.getObjectByName("screenlight") || null;
      cleanupTimeline = setCharTimeline(gltf.scene, camera);
      progress.loaded().then(() => {
        if (disposed) return;
        introTimer = setTimeout(() => { light.turnOnLights(); animations.startIntro(); }, 2500);
      });
    }).catch(() => {
      if (disposed) return;
      document.body.classList.add("avatar-unavailable");
      progress.clear();
    });
    let mouse = { x: 0, y: 0 }, interpolation = { x: 0.1, y: 0.2 };
    const onMouseMove = (event: MouseEvent) => handleMouseMove(event, (x, y) => (mouse = { x, y }));
    const onTouchMove = (event: TouchEvent) => handleTouchMove(event, (x, y) => (mouse = { x, y }));
    const onTouchEnd = () => handleTouchEnd((x, y, ix, iy) => { mouse = { x, y }; interpolation = { x: ix, y: iy }; });
    const landing = document.getElementById("landingDiv");
    document.addEventListener("mousemove", onMouseMove);
    landing?.addEventListener("touchmove", onTouchMove, { passive: true });
    landing?.addEventListener("touchend", onTouchEnd);
    window.addEventListener("resize", resize);
    const animate = () => {
      if (disposed) return;
      frame = requestAnimationFrame(animate);
      if (headBone) handleHeadRotation(headBone, mouse.x, mouse.y, interpolation.x, interpolation.y, THREE.MathUtils.lerp);
      if (screenLight) light.setPointLight(screenLight);
      const delta = clock.getDelta();
      mixer?.update(delta);
      // Character is no longer visible after the original scroll transition.
      if ((document.querySelector(".career-section")?.getBoundingClientRect().top ?? 1) > 0) renderer.render(scene, camera);
    };
    animate();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      clearTimeout(introTimer);
      progress.cancel();
      cleanupHover?.(); cleanupTimeline?.();
      mixer?.stopAllAction();
      document.removeEventListener("mousemove", onMouseMove);
      landing?.removeEventListener("touchmove", onTouchMove);
      landing?.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", resize);
      document.body.classList.remove("avatar-unavailable");
      scene.traverse(object => { if (object instanceof THREE.Mesh) { object.geometry.dispose(); const materials = Array.isArray(object.material) ? object.material : [object.material]; materials.forEach(m => m.dispose()); } });
      scene.environment?.dispose();
      scene.clear(); renderer.dispose(); renderer.domElement.remove();
    };
  }, [setLoading]);
  return <div className="character-container"><div className="character-model" ref={canvasDiv}><div className="character-rim"></div><div className="avatar-aura" aria-hidden="true"><i className="avatar-ring"/><i className="avatar-ring"/><i className="avatar-ring"/></div><div className="avatar-caption" aria-hidden="true">BUILD · DEBUG · ITERATE</div><div className="character-hover" ref={hoverDivRef}></div></div></div>;
};
export default Scene;
