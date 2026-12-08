import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import setCharacter, { disposeCharacter } from './utils/character';
import setLighting from './utils/lighting';
import { useLoading } from '../../context/LoadingProvider';
import { handleMouseMove, handleHeadRotation } from './utils/mouseUtils';
import setAnimations from './utils/animationUtils';
import { setProgress } from '../Loading';
import { setCharTimeline } from '../utils/GsapScroll';
import { getRenderProfile } from './utils/renderProfile';

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const { setLoading } = useLoading();

  useEffect(() => {
    const container = canvasDiv.current;
    if (!container) return;
    const profile = getRenderProfile();
    const scene = new THREE.Scene();
    const body = document.body;
    body.classList.remove('avatar-unavailable', 'avatar-rendered');
    let renderer: THREE.WebGLRenderer;
    try {
      // Actual context creation is the capability test; screen width is only a layout hint.
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (error) {
      console.warn('WebGL avatar unavailable:', error);
      body.classList.add('avatar-unavailable');
      setLoading(100);
      return () => body.classList.remove('avatar-unavailable');
    }
    const canvas = renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    const dpr = Math.min(window.devicePixelRatio || 1, profile.maxDpr);
    const fps = profile.fps;
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(canvas);
    const camera = new THREE.PerspectiveCamera(14.5, 1, 0.1, 1000);
    camera.position.set(0, profile.compact ? 13.0 : 13.1, 24.7);
    camera.zoom = 1.1;
    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;
      camera.aspect = width / height;
      if (profile.compact) {
        // Fit both dimensions of the first-fold portrait without changing DPR.
        // Preserve the close-up on tall phones and protect the head on short ones.
        const portraitWidth = Math.max(3.25, 3.65 * camera.aspect);
        camera.zoom = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect / portraitWidth;
      }
      renderer.setSize(width, height);
      camera.updateProjectionMatrix();
    };
    resize();
    const light = setLighting(scene);
    const loader = setCharacter();
    const progress = setProgress(setLoading);
    let stopped = false;
    let ready = false;
    let firstFrame = true;
    let frame = 0;
    let introTimer: ReturnType<typeof setTimeout> | undefined;
    let loadTimer: ReturnType<typeof setTimeout> | undefined;
    let animations: ReturnType<typeof setAnimations> | undefined;
    let character: THREE.Object3D | undefined;
    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Object3D | null = null;
    let cleanupTimeline: (() => void) | undefined;
    let scrollContext: gsap.Context | undefined;
    let cleanupHover: (() => void) | undefined;
    let observer: IntersectionObserver | undefined;
    let resizeObserver: ResizeObserver | undefined;
    let inView = true;
    let mouse = { x: 0, y: 0 };
    let lastFrame = 0;
    const landing = document.getElementById('landingDiv');
    const onMouse = (event: MouseEvent) => handleMouseMove(event, (x, y) => { mouse = { x, y }; });
    const onTouch = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      const rect = container.getBoundingClientRect();
      if (touch.clientY < rect.top || touch.clientY > rect.bottom || touch.clientX < rect.left || touch.clientX > rect.right) return;
      mouse = { x: THREE.MathUtils.clamp((touch.clientX - rect.left) / rect.width * 2 - 1, -1, 1),
        y: THREE.MathUtils.clamp(1 - (touch.clientY - rect.top) / rect.height * 2, -1, 1) };
    };
    const resetTouch = () => { mouse = { x: 0, y: 0 }; };

    function stopFrame() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
    }
    function shouldRender() {
      return !stopped && ready && !document.hidden && inView;
    }
    function startFrame() {
      if (shouldRender() && !frame) frame = requestAnimationFrame(animate);
    }
    function updateVisibility() {
      if (shouldRender()) startFrame(); else stopFrame();
    }
    function animate(now: number) {
      frame = 0;
      if (!shouldRender()) return;
      // Throttle actual draws, not merely animation updates. Clamp elapsed time after tab/scroll pauses.
      const elapsed = lastFrame ? now - lastFrame : 1000 / fps;
      if (elapsed >= 1000 / fps - 2) {
        try {
          lastFrame = now;
          if (headBone) {
            if (profile.compact) {
              headBone.rotation.y = THREE.MathUtils.lerp(headBone.rotation.y, mouse.x * 0.35, 0.12);
              headBone.rotation.x = THREE.MathUtils.lerp(headBone.rotation.x, -0.15 - mouse.y * 0.2, 0.12);
            } else handleHeadRotation(headBone, mouse.x, mouse.y, 0.1, 0.2, THREE.MathUtils.lerp);
          }
          if (screenLight && !profile.compact) light.setPointLight(screenLight);
          animations?.mixer.update(Math.min(elapsed / 1000, 0.1));
          renderer.render(scene, camera);
          if (firstFrame) {
            firstFrame = false;
            container?.classList.add('avatar-ready');
            body.classList.add('avatar-rendered');
          }
        } catch (error) { fail(error); return; }
      }
      startFrame();
    }
    function onContextLost(event: Event) {
      event.preventDefault();
      fail(new Error('WebGL context lost; displaying static avatar'));
    }
    function shutdown() {
      if (stopped) return;
      stopped = true;
      stopFrame();
      clearTimeout(introTimer);
      clearTimeout(loadTimer);
      progress?.cancel();
      loader.abort();
      observer?.disconnect();
      resizeObserver?.disconnect();
      cleanupHover?.();
      scrollContext?.revert();
      cleanupTimeline?.();
      animations?.dispose();
      document.removeEventListener('visibilitychange', updateVisibility);
      document.removeEventListener('mousemove', onMouse);
      landing?.removeEventListener('touchmove', onTouch);
      landing?.removeEventListener('touchend', resetTouch);
      landing?.removeEventListener('touchcancel', resetTouch);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', desktopScroll);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      light.dispose();
      if (character) disposeCharacter(character);
      scene.clear();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
      container?.classList.remove('avatar-ready');
      if (container) { container.style.removeProperty('visibility'); gsap.set(container, { clearProps: 'transform' }); }
      body.classList.remove('avatar-rendered');
    }
    function fail(error: unknown) {
      if (stopped) return;
      console.error('Avatar fallback activated:', error);
      shutdown();
      body.classList.add('avatar-unavailable');
      setLoading(100);
    }
    canvas.addEventListener('webglcontextlost', onContextLost);
    document.addEventListener('visibilitychange', updateVisibility);
    if (!profile.compact) document.addEventListener('mousemove', onMouse);
    landing?.addEventListener('touchmove', onTouch, { passive: true });
    landing?.addEventListener('touchend', resetTouch);
    landing?.addEventListener('touchcancel', resetTouch);
    window.addEventListener('resize', resize);
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(container);
    }
    if ('IntersectionObserver' in window) {
      if (profile.compact) {
        observer = new IntersectionObserver(entries => {
          inView = !!entries[0]?.isIntersecting;
          updateVisibility();
        }, { rootMargin: '80px' });
        observer.observe(container);
      } else {
        // Fixed desktop canvas remains visible through the original scroll sequence only.
        const career = document.querySelector('.career-section');
        const check = () => { inView = (career?.getBoundingClientRect().top ?? 1) > 0; updateVisibility(); };
        // Observe the fixed canvas and career boundary; the scroll handler below catches jumps.
        observer = new IntersectionObserver(check);
        if (career) observer.observe(career);
      }
    }
    const desktopScroll = () => {
      if (profile.compact) return;
      inView = (document.querySelector('.career-section')?.getBoundingClientRect().top ?? 1) > 0;
      container.style.visibility = inView ? 'visible' : 'hidden';
      if (hoverDivRef.current) hoverDivRef.current.style.pointerEvents = window.scrollY < window.innerHeight * 0.65 ? 'auto' : 'none';
      updateVisibility();
    };
    if (!profile.compact) window.addEventListener('scroll', desktopScroll, { passive: true });
    loadTimer = setTimeout(() => fail(new Error('Avatar load timed out')), 18000);
    loader.loadCharacter().then(gltf => {
      if (stopped) { disposeCharacter(gltf.scene); return; }
      character = gltf.scene;
      scene.add(character);
      animations = setAnimations(gltf);
      if (profile.compact) {
        // GLTFLoader sanitizes Blender names (Plane.004 becomes Plane004).
        // Hide the computer, screen illumination, keyboard and desk; keep the rig and seat.
        const deskProps = new Set(["screenlight", "Keyboard", "Plane002", "Plane003", "Plane004"]);
        character.children.forEach(object => {
          if (deskProps.has(object.name.replace(/\./g, ""))) object.visible = false;
        });
      }
      headBone = character.getObjectByName('spine006') || null;
      screenLight = character.getObjectByName('screenlight') || null;
      if (profile.compact) {
        animations.startIntro();
        light.turnOnLights();
        void progress.loaded();
      } else {
        if (hoverDivRef.current) cleanupHover = animations.hover(gltf, hoverDivRef.current);
        // Fixed canvas is centered by layout, not a CSS translate(-50%).
        // Reset before GSAP measures so a returning route cannot inherit scroll offsets.
        gsap.set(container, { x: 0, y: 0, xPercent: 0, yPercent: 0 });
        scrollContext = gsap.context(() => { cleanupTimeline = setCharTimeline(character!, camera); });
        ScrollTrigger.refresh();
        progress.loaded().then(() => {
          if (stopped) return;
          introTimer = setTimeout(() => { light.turnOnLights(); animations?.startIntro(); }, 2500);
        });
      }
      clearTimeout(loadTimer);
      ready = true;
      desktopScroll();
      startFrame();
    }).catch(fail);
    return () => {
      window.removeEventListener('scroll', desktopScroll);
      shutdown();
      body.classList.remove('avatar-unavailable', 'avatar-rendered');
    };
  }, [setLoading]);

  return <div className="character-container" aria-hidden="true"><div className="character-model" ref={canvasDiv}>
    <div className="character-rim"/><div className="avatar-aura"><i className="avatar-ring"/><i className="avatar-ring"/><i className="avatar-ring"/></div>
    <div className="avatar-caption">BUILD · DEBUG · ITERATE</div><div className="character-hover" ref={hoverDivRef}/>
  </div></div>;
};
export default Scene;
