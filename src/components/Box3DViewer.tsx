import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Box2DFallback, BoxVisualProps } from './Box2DFallback';
import { Language } from '../types';

interface Box3DViewerProps extends BoxVisualProps {
  lang: Language;
  prefer2D: boolean;
  darkMode: boolean;
  onToggleMode?: () => void;
}

const _vec3 = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _color = new THREE.Color();

function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoft = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl: isSoft };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

export const Box3DViewer: React.FC<Box3DViewerProps> = ({
  a,
  b,
  c,
  unitLabel = 'cm',
  labelA,
  labelB,
  labelC,
  visibleLayers,
  waterHeight,
  showUnitCubes = true,
  height = 290,
  lang,
  prefer2D,
  darkMode,
  onToggleMode,
}) => {
  const glProbe = useMemo(() => detectSoftwareWebGL(), []);
  const [local2D, setLocal2D] = useState(false);
  const use2D = prefer2D || local2D || !glProbe.supported;

  const mountRef = useRef<HTMLDivElement | null>(null);
  const labelARef = useRef<HTMLDivElement | null>(null);
  const labelBRef = useRef<HTMLDivElement | null>(null);
  const labelCRef = useRef<HTMLDivElement | null>(null);

  // Store latest props in refs so WebGL scene updates without tearing down renderer
  const dimsRef = useRef({ a, b, c, visibleLayers, waterHeight, showUnitCubes, darkMode });
  dimsRef.current = { a, b, c, visibleLayers, waterHeight, showUnitCubes, darkMode };

  const rebuildSceneRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (use2D) return;
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = glProbe.isSoftwareGl;
    const width = container.clientWidth || 400;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setLocal2D(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 200);
    camera.position.set(10, 8.5, 11.5);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.minDistance = 4;
    controls.maxDistance = 36;
    controls.maxPolarAngle = Math.PI * 0.48;

    // 3-point + hemisphere studio rig
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.45);
    keyLight.position.set(9, 14, 8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.65);
    rimLight.position.set(-8, 6, -9);
    scene.add(rimLight);

    // Contact shadow disc grounded at Y = 0
    const shadowGeo = new THREE.CircleGeometry(6.5, 32);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x0369a1,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });
    const groundDisc = new THREE.Mesh(shadowGeo, shadowMat);
    groundDisc.rotation.x = -Math.PI / 2;
    groundDisc.position.y = -0.02;
    scene.add(groundDisc);

    // Group holding the current box assembly
    const boxGroup = new THREE.Group();
    scene.add(boxGroup);

    // Shared unit cube geometry + material for InstancedMesh
    const unitCubeGeo = new THREE.BoxGeometry(0.92, 0.92, 0.92);
    const unitCubeMat = new THREE.MeshStandardMaterial({
      roughness: 0.28,
      metalness: 0.08,
    });

    const disposableObjects: { dispose: () => void }[] = [
      shadowGeo,
      shadowMat,
      unitCubeGeo,
      unitCubeMat,
      envTex,
    ];

    const dynamicDisposables: { dispose: () => void }[] = [];

    const clearDynamic = () => {
      while (boxGroup.children.length > 0) {
        boxGroup.remove(boxGroup.children[0]);
      }
      while (dynamicDisposables.length > 0) {
        dynamicDisposables.pop()?.dispose();
      }
    };

    const anchorA = new THREE.Vector3();
    const anchorB = new THREE.Vector3();
    const anchorC = new THREE.Vector3();

    const rebuildBox = () => {
      clearDynamic();
      const d = dimsRef.current;
      const maxDim = Math.max(d.a, d.b, d.c, 1);
      // Normalize visual scale so box fits comfortably in viewport
      const unitScale = maxDim > 8 ? 6.5 / maxDim : 1;

      const sx = d.a * unitScale;
      const sy = d.c * unitScale;
      const sz = d.b * unitScale;

      // Grounded bottom-center at (0, 0, 0)
      boxGroup.position.set(0, 0, 0);

      // Glass container wireframe
      const tankGeo = new THREE.BoxGeometry(sx + 0.04, sy + 0.04, sz + 0.04);
      const edgesGeo = new THREE.EdgesGeometry(tankGeo);
      const edgesMat = new THREE.LineBasicMaterial({
        color: d.darkMode ? 0x7dd3fc : 0x0284c7,
      });
      const edgesLine = new THREE.LineSegments(edgesGeo, edgesMat);
      edgesLine.position.set(0, sy / 2, 0);
      boxGroup.add(edgesLine);
      dynamicDisposables.push(tankGeo, edgesGeo, edgesMat);

      // Subtle translucent glass shell
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.14,
        roughness: 0.12,
        depthWrite: false,
      });
      const glassMesh = new THREE.Mesh(tankGeo, glassMat);
      glassMesh.position.set(0, sy / 2, 0);
      glassMesh.renderOrder = 3;
      boxGroup.add(glassMesh);
      dynamicDisposables.push(glassMat);

      // Unit cubes via InstancedMesh
      const totalCubes = d.a * d.b * d.c;
      const activeLayers =
        d.visibleLayers !== undefined ? Math.min(d.visibleLayers, d.c) : d.c;
      const visibleCount = d.a * d.b * activeLayers;

      if (d.showUnitCubes && totalCubes <= 1000 && visibleCount > 0) {
        const inst = new THREE.InstancedMesh(unitCubeGeo, unitCubeMat, visibleCount);
        let idx = 0;
        for (let y = 0; y < activeLayers; y++) {
          const isHighlightLayer =
            d.visibleLayers !== undefined && y === activeLayers - 1;
          for (let x = 0; x < d.a; x++) {
            for (let z = 0; z < d.b; z++) {
              const px = (x - (d.a - 1) / 2) * unitScale;
              const py = (y + 0.5) * unitScale;
              const pz = (z - (d.b - 1) / 2) * unitScale;
              _mat4.makeTranslation(px, py, pz);
              _mat4.scale(_vec3.set(unitScale, unitScale, unitScale));
              inst.setMatrixAt(idx, _mat4);

              if (isHighlightLayer) {
                _color.setHex(0xfacc15);
              } else {
                const checker = (x + y + z) % 2 === 0;
                _color.setHex(checker ? 0x38bdf8 : 0x0ea5e9);
              }
              inst.setColorAt(idx, _color);
              idx += 1;
            }
          }
        }
        inst.instanceMatrix.needsUpdate = true;
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
        inst.computeBoundingSphere();
        boxGroup.add(inst);
      }

      // Water volume fill if waterHeight > 0
      if (d.waterHeight !== undefined && d.waterHeight > 0) {
        const wh = Math.min(d.waterHeight, d.c) * unitScale;
        const waterGeo = new THREE.BoxGeometry(sx - 0.04, wh, sz - 0.04);
        const waterMat = new THREE.MeshPhysicalMaterial({
          color: 0x0ea5e9,
          transparent: true,
          opacity: 0.62,
          roughness: 0.15,
          metalness: 0.05,
        });
        const waterMesh = new THREE.Mesh(waterGeo, waterMat);
        waterMesh.position.set(0, wh / 2, 0);
        waterMesh.renderOrder = 2;
        boxGroup.add(waterMesh);
        dynamicDisposables.push(waterGeo, waterMat);
      }

      // Update camera target & distance cleanly
      controls.target.set(0, sy / 2, 0);
      const dist = Math.max(sx, sy, sz) * 1.9 + 3.5;
      if (camera.position.length() < 1) {
        camera.position.set(dist * 0.72, dist * 0.58, dist * 0.78);
      }
      controls.update();

      // Anchor positions for 3 edge labels
      anchorA.set(0, -0.35, sz / 2 + 0.35);
      anchorB.set(sx / 2 + 0.35, -0.35, 0);
      anchorC.set(-sx / 2 - 0.35, sy / 2, sz / 2 + 0.2);
    };

    const projectLabels = () => {
      const w = container.clientWidth || width;
      const h = height;
      const updateEl = (el: HTMLDivElement | null, world: THREE.Vector3) => {
        if (!el) return;
        _vec3.copy(world).project(camera);
        const x = ((_vec3.x + 1) / 2) * w;
        const y = ((-_vec3.y + 1) / 2) * h;
        el.style.transform = `translate(-50%, -50%) translate(${Math.round(x)}px, ${Math.round(y)}px)`;
      };
      updateEl(labelARef.current, anchorA);
      updateEl(labelBRef.current, anchorB);
      updateEl(labelCRef.current, anchorC);
    };

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (!gl || typeof gl.fenceSync !== 'function') {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } catch {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        controls.update();
        renderer.render(scene, camera);
        projectLabels();
        const done = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    };

    rebuildSceneRef.current = () => {
      rebuildBox();
      requestRender();
    };

    rebuildBox();
    // Position camera nicely on initial mount
    const maxDim = Math.max(a, b, c, 1);
    const unitScale = maxDim > 8 ? 6.5 / maxDim : 1;
    const dist = Math.max(a, b, c) * unitScale * 1.85 + 3.2;
    camera.position.set(dist * 0.72, dist * 0.56, dist * 0.78);
    controls.update();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    requestRender();

    const onControlsChange = () => requestRender();
    controls.addEventListener('change', onControlsChange);

    const onResize = () => {
      if (!container || disposed) return;
      const nw = container.clientWidth || 400;
      camera.aspect = nw / height;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, height);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      clearDynamic();
      disposableObjects.forEach((o) => o.dispose());
      renderer.dispose();
      rebuildSceneRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [use2D, height]);

  // Update 3D box whenever dimensions/layers/water change
  useEffect(() => {
    if (!use2D && rebuildSceneRef.current) {
      rebuildSceneRef.current();
    }
  }, [a, b, c, visibleLayers, waterHeight, showUnitCubes, darkMode, use2D]);

  const toggleModeLabel = {
    uz: use2D ? '3D ko‘rinish' : '2D rejim',
    ru: use2D ? '3D вид' : '2D режим',
    en: use2D ? '3D view' : '2D mode',
  }[lang];

  const dragHint = {
    uz: 'Aylantirish uchun buring',
    ru: 'Потяните, чтобы вращать',
    en: 'Drag to rotate',
  }[lang];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50 to-cyan-50/70 dark:border-sky-800/80 dark:from-slate-900 dark:to-sky-950/70">
      <div className="flex items-center justify-between border-b border-sky-100 px-3 py-2 text-xs dark:border-sky-900/70">
        <span className="font-semibold text-sky-800 dark:text-sky-200">
          {use2D ? '📐 2D' : `🧊 3D · ${dragHint}`}
        </span>
        <button
          type="button"
          onClick={() => {
            if (onToggleMode) onToggleMode();
            else setLocal2D((v) => !v);
          }}
          className="cursor-pointer rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-xs font-bold text-sky-800 transition-colors hover:bg-sky-100 dark:border-sky-700 dark:bg-slate-800 dark:text-sky-100 dark:hover:bg-slate-700"
        >
          {toggleModeLabel}
        </button>
      </div>

      {use2D ? (
        <div className="p-2">
          <Box2DFallback
            a={a}
            b={b}
            c={c}
            unitLabel={unitLabel}
            labelA={labelA}
            labelB={labelB}
            labelC={labelC}
            visibleLayers={visibleLayers}
            waterHeight={waterHeight}
            showUnitCubes={showUnitCubes}
            height={height}
          />
        </div>
      ) : (
        <div className="relative w-full" style={{ height }}>
          <div ref={mountRef} className="h-full w-full touch-none" />
          {/* Projected 3D edge labels (no backdrop-blur over WebGL!) */}
          <div
            ref={labelARef}
            className="font-math pointer-events-none absolute top-0 left-0 rounded-md bg-slate-900/85 px-2 py-0.5 text-xs font-bold text-white"
          >
            {labelA ?? `${a} ${unitLabel}`}
          </div>
          <div
            ref={labelBRef}
            className="font-math pointer-events-none absolute top-0 left-0 rounded-md bg-slate-900/85 px-2 py-0.5 text-xs font-bold text-white"
          >
            {labelB ?? `${b} ${unitLabel}`}
          </div>
          <div
            ref={labelCRef}
            className="font-math pointer-events-none absolute top-0 left-0 rounded-md bg-slate-900/85 px-2 py-0.5 text-xs font-bold text-white"
          >
            {labelC ?? `${c} ${unitLabel}`}
          </div>
        </div>
      )}
    </div>
  );
};
