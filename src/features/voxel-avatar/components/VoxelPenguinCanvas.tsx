'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCcw } from 'lucide-react';
import { BRAND_INFO } from '@/lib/constants';
import { buildVoxelPenguin } from '../build-penguin';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion';

export interface VoxelPenguinCanvasProps {
  hintDesktop: string;
  hintMobile: string;
  resetLabel: string;
}

const detectSoftwareWebGL = (): boolean => {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
};

export const VoxelPenguinCanvas = ({
  hintDesktop,
  hintMobile,
  resetLabel,
}: VoxelPenguinCanvasProps) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const resetHandlerRef = useRef<(() => void) | null>(null);
  const hasRenderedFirstFrameRef = useRef(false);
  const [fallback, setFallback] = useState(false);
  const [ready, setReady] = useState(false);
  const prefersReducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      queueMicrotask(() => setFallback(true));
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.78;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Subtle studio environment map so the scouter lens keeps crisp specular highlights without washing out
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.32;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.45, 6.2);
    camera.lookAt(0, -0.08, 0);

    // Balanced, moody three-point studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0x8ec5ff, 0x0e131d, 0.36);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 0.92);
    keyLight.position.set(4.5, 6.5, 5.5);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -3.2;
      keyLight.shadow.camera.right = 3.2;
      keyLight.shadow.camera.top = 3.2;
      keyLight.shadow.camera.bottom = -3.2;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x71b3ff, 0.32);
    fillLight.position.set(-4.5, 2.2, 3.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x7754f5, 0.52);
    rimLight.position.set(-2.2, 3.6, -5.0);
    scene.add(rimLight);

    const tealAccentLight = new THREE.DirectionalLight(0x2dd4bf, 0.36);
    tealAccentLight.position.set(3.5, -1.2, -3.5);
    scene.add(tealAccentLight);

    const penguin = buildVoxelPenguin(isSoftwareGl);
    scene.add(penguin.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Cursor tracking + gentle drag rotation state
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    let userYaw = -0.22;
    let userYawTarget = -0.22;
    let isDragging = false;
    let lastDragX = 0;

    resetHandlerRef.current = () => {
      userYawTarget = -0.22;
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (isDragging) {
        const dx = event.clientX - lastDragX;
        lastDragX = event.clientX;
        userYawTarget += dx * 0.012;
        return;
      }
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handleCanvasPointerDown = (event: PointerEvent) => {
      isDragging = true;
      lastDragX = event.clientX;
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setFallback(true);
    };

    const handleContextRestored = () => {
      setFallback(false);
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('resize', handleResize);
    renderer.domElement.addEventListener('pointerdown', handleCanvasPointerDown);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    };

    const tick = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const motionScale = prefersReducedMotion ? 0.15 : 1;

      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 6, delta);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 6, delta);
      userYaw = THREE.MathUtils.damp(userYaw, userYawTarget, 7, delta);

      // Gentle alive hover bob
      penguin.root.position.y = Math.sin(elapsed * 1.4) * 0.08 * motionScale;
      penguin.root.rotation.y = userYaw + pointerCurrent.x * 0.18;

      // Head tracks cursor with characterful tilt
      penguin.headGroup.rotation.y = pointerCurrent.x * 0.36;
      penguin.headGroup.rotation.x = pointerCurrent.y * 0.22;
      penguin.headGroup.rotation.z = -pointerCurrent.x * 0.06;

      // Flipper breathing motion (angled outward from torso)
      const flap = Math.sin(elapsed * 2.1) * 0.08 * motionScale;
      penguin.leftWing.rotation.z = -0.24 - flap;
      penguin.rightWing.rotation.z = 0.24 + flap;

      // Orbiting voxel blocks float gently around the mascot
      penguin.orbitCubes.forEach((cube, index) => {
        const phase = elapsed * (0.9 + index * 0.18) + index * 1.3;
        cube.position.y = Number(cube.userData.baseY) + Math.sin(phase) * 0.14 * motionScale;
        cube.rotation.x += delta * 0.45 * motionScale;
        cube.rotation.y += delta * 0.65 * motionScale;
      });

      // Subtle scouter HUD pixel twinkle (calm opacity pulse on tiny pixel blocks inside 3D visor)
      penguin.hudBars.forEach((bar, i) => {
        bar.visible = i === 3 || Math.sin(elapsed * 2.4 + i * 1.6) > -0.65;
      });

      renderer.render(scene, camera);
      if (!hasRenderedFirstFrameRef.current) {
        hasRenderedFirstFrameRef.current = true;
        setReady(true);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handleCanvasPointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      penguin.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, [prefersReducedMotion]);

  return (
    <div className="relative flex h-[340px] w-full flex-col items-center justify-center rounded-3xl border border-line/80 bg-surface/60 sm:h-[420px] lg:h-[460px]">
      {/* Subtle architectural corner marks */}
      <span aria-hidden="true" className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t border-brand-teal/60" />
      <span aria-hidden="true" className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-brand-blue/60" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-brand-violet/60" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r border-brand-teal/60" />

      {!fallback ? (
        <div
          ref={mountRef}
          data-cursor="interactive"
          className="h-full w-full touch-none select-none active:cursor-grabbing"
          aria-label="Interactive 3D voxel penguin mascot with scouter"
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-4 p-8">
          <Image
            src={BRAND_INFO.isotypePath}
            alt={`${BRAND_INFO.alias} penguin mascot`}
            width={180}
            height={180}
            referrerPolicy="no-referrer"
            className="object-contain"
          />
        </div>
      )}

      {/* Non-intrusive loading mask while WebGL initializes first frame */}
      {!ready && !fallback && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <Image
            src={BRAND_INFO.isotypePath}
            alt={BRAND_INFO.alias}
            width={120}
            height={120}
            referrerPolicy="no-referrer"
            className="opacity-40"
          />
        </div>
      )}

      {/* Quiet bottom helper bar (solid rgba, never backdrop-blur over WebGL) */}
      <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-3 rounded-xl bg-[#0A0A0F]/80 px-3 py-2 text-[11px] font-mono text-ink-secondary">
        <span className="truncate md:hidden">{hintMobile}</span>
        <span className="hidden truncate md:inline">{hintDesktop}</span>
        {!fallback && (
          <button
            type="button"
            onClick={() => resetHandlerRef.current?.()}
            className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-ink-primary transition-colors md:hover:bg-card md:hover:text-brand-teal cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>{resetLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
};
