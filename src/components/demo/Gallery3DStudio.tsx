"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Box, RotateCw, RefreshCw, MessageCircle, Sparkles } from 'lucide-react';
import { DemoThemeConfig } from '@/data/demoThemes';

interface Props {
  theme: DemoThemeConfig;
  initialSet?: SetMode;
}

type SetMode = 'prada' | 'bonbon';
type ChannelKey = 'table_top' | 'set_legs' | 'chair_fabric' | 'console_body' | 'fabric' | 'leg';

interface SwatchItem {
  id: string;
  name: string;
  hex: string;
  kind: 'orig' | 'marble' | 'travertine' | 'wood' | 'lacquer' | 'metal' | 'boucle' | 'linen' | 'tweed' | 'chenille';
  tex?: string;
}

const TOP_SWATCHES: SwatchItem[] = [
  { id: 'orig', name: 'Orijinal', hex: 'ORIG', kind: 'orig' },
  { id: 'calacatta', name: 'Calacatta Mermer', hex: '#F3F1EC', kind: 'marble', tex: '/textures/calacatta-marble.jpg' },
  { id: 'traverten', name: 'Doğal Traverten', hex: '#DFD2BD', kind: 'travertine', tex: '/textures/travertine.jpg' },
  { id: 'rosso', name: 'Rosso Mermer', hex: '#5D232A', kind: 'marble', tex: '/textures/rosso-levanto.jpg' },
  { id: 'nero', name: 'Nero Mermer', hex: '#222326', kind: 'marble', tex: '/textures/nero-marquina.jpg' },
  { id: 'mese', name: 'Doğal Meşe', hex: '#C6A378', kind: 'wood', tex: '/textures/natural-oak.jpg' },
  { id: 'ceviz', name: 'Sıcak Ceviz', hex: '#7E583C', kind: 'wood', tex: '/textures/american-walnut.jpg' },
  { id: 'fume-ceviz', name: 'Füme Ceviz', hex: '#4F3E33', kind: 'wood', tex: '/textures/smoked-walnut.jpg' },
  { id: 'krem-lake', name: 'Krem Lake', hex: '#F2EDE4', kind: 'lacquer' },
];

const LEG_SWATCHES: SwatchItem[] = [
  { id: 'orig', name: 'Orijinal', hex: 'ORIG', kind: 'orig' },
  { id: 'ceviz', name: 'Sıcak Ceviz', hex: '#7A5438', kind: 'wood', tex: '/textures/american-walnut.jpg' },
  { id: 'fume-ceviz', name: 'Füme Ceviz', hex: '#4F3E33', kind: 'wood', tex: '/textures/smoked-walnut.jpg' },
  { id: 'mese', name: 'Doğal Meşe', hex: '#C6A378', kind: 'wood', tex: '/textures/natural-oak.jpg' },
  { id: 'krem-lake', name: 'Krem Lake', hex: '#F1ECE3', kind: 'lacquer' },
  { id: 'kasmir-mat', name: 'Kaşmir Mat', hex: '#BFB2A3', kind: 'lacquer' },
  { id: 'antrasit', name: 'Antrasit', hex: '#36383D', kind: 'metal' },
  { id: 'siyah-mat', name: 'Mat Siyah', hex: '#1B1C1E', kind: 'metal' },
  { id: 'bronz-gold', name: 'Fırçalı Gold', hex: '#B89552', kind: 'metal' },
];

const FABRIC_SWATCHES: SwatchItem[] = [
  { id: 'orig', name: 'Orijinal', hex: 'ORIG', kind: 'orig' },
  { id: 'pera-krem', name: 'Pera Krem Bukle', hex: '#F2ECE2', kind: 'boucle', tex: '/textures/boucle-fabric.jpg' },
  { id: 'pera-inci', name: 'Pera İnci Keten', hex: '#E6DFD3', kind: 'linen', tex: '/textures/linen-fabric.jpg' },
  { id: 'pera-sampanya', name: 'Pera Şampanya', hex: '#DDD2BE', kind: 'tweed', tex: '/textures/pera-tweed.jpg' },
  { id: 'pera-kasmir', name: 'Pera Kaşmir', hex: '#C5B29C', kind: 'chenille', tex: '/textures/pera-chenille.jpg' },
  { id: 'pera-vizon', name: 'Pera Vizon', hex: '#A89786', kind: 'tweed', tex: '/textures/pera-tweed.jpg' },
  { id: 'pera-tarcin', name: 'Pera Tarçın', hex: '#B06C49', kind: 'tweed', tex: '/textures/pera-tweed.jpg' },
  { id: 'pera-kiremit', name: 'Pera Kiremit', hex: '#A6523C', kind: 'boucle', tex: '/textures/boucle-fabric.jpg' },
  { id: 'pera-adacayi', name: 'Pera Adaçayı', hex: '#87937E', kind: 'tweed', tex: '/textures/pera-tweed.jpg' },
  { id: 'pera-tas', name: 'Pera Taş Şönil', hex: '#8E8A84', kind: 'chenille', tex: '/textures/pera-chenille.jpg' },
  { id: 'pera-kahve', name: 'Pera Kahve', hex: '#634B3E', kind: 'chenille', tex: '/textures/pera-chenille.jpg' },
  { id: 'pera-antrasit', name: 'Pera Antrasit', hex: '#3E4045', kind: 'tweed', tex: '/textures/pera-tweed.jpg' },
];

export default function Gallery3DStudio({ theme, initialSet = 'prada' }: Props) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const apiRef = useRef<{
    applyMaterial?: (channel: ChannelKey, item: SwatchItem) => void;
    rotate?: (deg: number) => void;
    reset?: () => void;
  }>({});

  const [setMode, setSetMode] = useState<SetMode>(initialSet);
  const [channel, setChannel] = useState<ChannelKey>(initialSet === 'prada' ? 'table_top' : 'fabric');
  const [loading, setLoading] = useState(true);
  const [chosen, setChosen] = useState<Record<ChannelKey, SwatchItem>>({
    table_top: TOP_SWATCHES[0],
    set_legs: LEG_SWATCHES[0],
    chair_fabric: FABRIC_SWATCHES[0],
    console_body: LEG_SWATCHES[0],
    fabric: FABRIC_SWATCHES[0],
    leg: LEG_SWATCHES[0],
  });

  const channels: { key: ChannelKey; label: string; palette: SwatchItem[] }[] =
    setMode === 'prada'
      ? [
          { key: 'table_top', label: 'Üst Tablalar', palette: TOP_SWATCHES },
          { key: 'set_legs', label: 'Takım Ayakları', palette: LEG_SWATCHES },
          { key: 'chair_fabric', label: 'Sandalye Kumaşı', palette: FABRIC_SWATCHES },
          { key: 'console_body', label: 'Konsol Gövde', palette: LEG_SWATCHES },
        ]
      : [
          { key: 'fabric', label: 'Pera Kumaş Kartelası', palette: FABRIC_SWATCHES },
          { key: 'leg', label: 'Ayak & Ahşap', palette: LEG_SWATCHES },
        ];

  useEffect(() => {
    setChannel(setMode === 'prada' ? 'table_top' : 'fabric');
  }, [setMode]);

  useEffect(() => {
    let disposed = false;
    let animId = 0;
    let renderer: any = null;
    const host = hostRef.current;
    if (!host) return;
    setLoading(true);
    host.innerHTML = '';

    (async () => {
      try {
        const THREE = await import('three');
        const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');
        const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
        const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
        if (disposed || !host) return;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color('#F7F7F6');

        const w = host.clientWidth || 800;
        const h = host.clientHeight || 520;
        const camera = new THREE.PerspectiveCamera(26, w / h, 0.1, 60);
        camera.position.set(0, 2.35, 5.4);

        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.02;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        host.appendChild(renderer.domElement);

        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

        // 4-point museum studio lighting
        scene.add(new THREE.HemisphereLight(0xffffff, 0xe8e4dc, 0.85));
        const keyLight = new THREE.DirectionalLight(0xfffcf7, 1.35);
        keyLight.position.set(4.5, 7.5, 5.0);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(2048, 2048);
        keyLight.shadow.radius = 5;
        keyLight.shadow.bias = -0.0004;
        keyLight.shadow.camera.near = 1;
        keyLight.shadow.camera.far = 20;
        keyLight.shadow.camera.left = -4;
        keyLight.shadow.camera.right = 4;
        keyLight.shadow.camera.top = 4;
        keyLight.shadow.camera.bottom = -4;
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xf3f6ff, 0.55);
        fillLight.position.set(-5.0, 4.0, 3.0);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xfff7eb, 0.45);
        rimLight.position.set(0, 5.0, -6.0);
        scene.add(rimLight);

        // Soft studio shadow floor
        const floor = new THREE.Mesh(
          new THREE.PlaneGeometry(24, 24),
          new THREE.ShadowMaterial({ opacity: 0.14 })
        );
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        scene.add(floor);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.06;
        controls.maxPolarAngle = Math.PI / 2 - 0.04;
        controls.minDistance = 2.0;
        controls.maxDistance = 11.0;
        controls.target.set(0, 0.55, 0);

        const stageGroup = new THREE.Group();
        scene.add(stageGroup);

        const texLoader = new THREE.TextureLoader();
        const texCache: Record<string, any> = {};
        const maxAniso = renderer.capabilities.getMaxAnisotropy();

        function getPhotoTex(item: SwatchItem) {
          if (!item.tex) return null;
          if (texCache[item.tex]) return texCache[item.tex];
          const t = texLoader.load(item.tex);
          t.colorSpace = THREE.SRGBColorSpace;
          t.wrapS = THREE.MirroredRepeatWrapping;
          t.wrapT = THREE.MirroredRepeatWrapping;
          t.anisotropy = maxAniso;
          texCache[item.tex] = t;
          return t;
        }

        function applyBoxUVs(mesh: any, scale: number, isWood: boolean) {
          const geo = mesh.geometry;
          if (!geo || !geo.attributes?.position) return;
          if (!mesh.userData.origUv && geo.attributes.uv) {
            mesh.userData.origUv = geo.attributes.uv.clone();
          }
          const pos = geo.attributes.position;
          let norm = geo.attributes.normal;
          if (!norm) {
            geo.computeVertexNormals();
            norm = geo.attributes.normal;
          }
          const uvs = new Float32Array(pos.count * 2);
          for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
            const nx = Math.abs(norm.getX(i)), ny = Math.abs(norm.getY(i)), nz = Math.abs(norm.getZ(i));
            if (ny >= nx && ny >= nz) {
              // Horizontal tabletop/console grain flowing left-to-right along the table length
              uvs[i * 2] = z * scale;
              uvs[i * 2 + 1] = x * scale;
            } else if (nx >= ny && nx >= nz) {
              uvs[i * 2] = (isWood ? z : z) * scale;
              uvs[i * 2 + 1] = y * scale;
            } else {
              uvs[i * 2] = x * scale;
              uvs[i * 2 + 1] = y * scale;
            }
          }
          geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
          geo.attributes.uv.needsUpdate = true;
        }

        const pieces =
          setMode === 'prada'
            ? [
                { id: 'dmasa', url: '/models/prada-masa.glb?v=20261216b', x: 0, z: 0.25, rot: 0 },
                { id: 'ds1', url: '/models/prada-sandalye.glb?v=20261216c', x: -0.48, z: -0.43, rot: 0 },
                { id: 'ds2', url: '/models/prada-sandalye.glb?v=20261216c', x: 0.48, z: -0.43, rot: 0 },
                { id: 'ds3', url: '/models/prada-sandalye.glb?v=20261216c', x: -0.48, z: 0.93, rot: 180 },
                { id: 'ds4', url: '/models/prada-sandalye.glb?v=20261216c', x: 0.48, z: 0.93, rot: 180 },
                { id: 'dkonsol', url: '/models/prada-konsol.glb?v=20261207v3', x: 0, z: -1.42, rot: 0 },
              ]
            : [
                { id: 'sofa3', url: '/models/bonbon-3lu-koltuk.glb', x: 0, z: -0.55, rot: 0 },
                { id: 'berjer', url: '/models/bonbon-berjer.glb', x: 1.55, z: 0.55, rot: -115 },
              ];

        const loader = new GLTFLoader();
        let loaded = 0;

        pieces.forEach((spec) => {
          loader.load(spec.url, (gltf: any) => {
            if (disposed) return;
            const model = gltf.scene;
            model.updateMatrixWorld(true);
            const box = new THREE.Box3().setFromObject(model);
            const center = box.getCenter(new THREE.Vector3());
            model.position.x -= center.x;
            model.position.z -= center.z;
            model.position.y -= box.min.y;

            const isTable = spec.id === 'dmasa';
            const isConsole = spec.id === 'dkonsol';
            const isChair = spec.id.startsWith('ds');

            model.traverse((ch: any) => {
              if (!ch.isMesh || !ch.material) return;
              ch.castShadow = true;
              ch.receiveShadow = true;
              ch.material = ch.material.clone();
              const matName = (ch.material.name || '').toLowerCase();
              const meshName = (ch.name || '').toLowerCase();
              ch.userData.origColor = ch.material.color ? ch.material.color.getHex() : 0xffffff;
              ch.userData.origMap = ch.material.map || null;
              ch.userData.origRoughness = ch.material.roughness;
              ch.userData.origMetalness = ch.material.metalness;

              if (isTable) {
                ch.userData.partRole = /tabla|lake/.test(matName) ? 'table_top' : 'set_legs';
              } else if (isConsole) {
                if (/ayna|halo|slot|cam/.test(meshName) || /ayna|halo|slot/.test(matName)) {
                  ch.userData.partRole = 'mirror';
                } else if (/usttabla|üsttabla|ust_tabla|tabla/.test(meshName) || /tabla/.test(matName)) {
                  ch.userData.partRole = 'table_top';
                } else if (/ayak|altcerceve|kulp/.test(meshName) || /ceviz/.test(matName)) {
                  ch.userData.partRole = 'set_legs';
                } else {
                  ch.userData.partRole = 'console_body';
                }
              } else if (isChair) {
                const isLeg = /ceviz|ahsap|ayak/.test(matName);
                ch.userData.partRole = isLeg ? 'set_legs' : 'chair_fabric';
                if (!isLeg) {
                  ch.material.roughness = 1.0;
                  ch.material.metalness = 0.0;
                  ch.material.roughnessMap = null;
                  if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.06;
                }
              } else {
                const isLeg = /ceviz|ahsap|ayak/.test(matName);
                ch.userData.partRole = isLeg ? 'leg' : 'fabric';
                if (!isLeg) {
                  ch.material.roughness = 1.0;
                  ch.material.metalness = 0.0;
                  ch.material.roughnessMap = null;
                  if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.06;
                }
              }
            });

            const root = new THREE.Group();
            root.add(model);
            root.position.set(spec.x, 0, spec.z);
            root.rotation.y = THREE.MathUtils.degToRad(spec.rot);
            stageGroup.add(root);

            loaded++;
            if (loaded === pieces.length) setLoading(false);
          });
        });

        apiRef.current = {
          rotate: (deg: number) => {
            stageGroup.rotation.y += THREE.MathUtils.degToRad(deg);
          },
          reset: () => {
            stageGroup.rotation.y = 0;
            camera.position.set(0, 2.35, 5.4);
            controls.target.set(0, 0.55, 0);
            controls.update();
          },
          applyMaterial: (chKey: ChannelKey, item: SwatchItem) => {
            const isOrig = item.hex === 'ORIG';
            const photoTex = isOrig ? null : getPhotoTex(item);
            const isFab = ['boucle', 'linen', 'tweed', 'chenille'].includes(item.kind);

            stageGroup.traverse((ch: any) => {
              if (!ch.isMesh || !ch.material || ch.userData.partRole !== chKey) return;
              if (isOrig) {
                if (ch.userData.origUv && ch.geometry) {
                  ch.geometry.setAttribute('uv', ch.userData.origUv.clone());
                  ch.geometry.attributes.uv.needsUpdate = true;
                }
                ch.material.map = ch.userData.origMap || null;
                ch.material.bumpMap = null;
                ch.material.color?.setHex(ch.userData.origColor || 0xffffff);
                ch.material.roughness = ch.userData.origRoughness ?? 0.85;
                ch.material.metalness = ch.userData.origMetalness ?? 0;
                ch.material.needsUpdate = true;
                return;
              }
              ch.material.normalMap = null;
              ch.material.aoMap = null;
              if (photoTex) {
                const sc = item.kind === 'marble' || item.kind === 'travertine' ? 0.68 : item.kind === 'wood' ? 1.25 : 7.0;
                applyBoxUVs(ch, sc, item.kind === 'wood');
                ch.material.map = photoTex;
                ch.material.bumpMap = isFab ? photoTex : null;
                ch.material.bumpScale = isFab ? 0.008 : 0;
                ch.material.color?.set(isFab ? item.hex : '#ffffff');
              } else {
                ch.material.map = null;
                ch.material.bumpMap = null;
                ch.material.color?.set(item.hex);
              }

              if (item.kind === 'marble') {
                ch.material.roughness = 0.22; ch.material.metalness = 0.04;
                if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.52;
              } else if (item.kind === 'wood') {
                ch.material.roughness = 0.68; ch.material.metalness = 0.0;
                if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.18;
              } else if (isFab) {
                ch.material.roughness = 1.0; ch.material.metalness = 0.0;
                if ('envMapIntensity' in ch.material) ch.material.envMapIntensity = 0.06;
              } else {
                ch.material.roughness = 0.36; ch.material.metalness = item.kind === 'metal' ? 0.5 : 0.04;
              }
              ch.material.needsUpdate = true;
            });
          },
        };

        const onResize = () => {
          if (!host || !renderer) return;
          const nw = host.clientWidth || 800;
          const nh = host.clientHeight || 520;
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        };
        window.addEventListener('resize', onResize);

        const tick = () => {
          if (disposed) return;
          animId = requestAnimationFrame(tick);
          controls.update();
          renderer.render(scene, camera);
        };
        tick();

        return () => {
          window.removeEventListener('resize', onResize);
        };
      } catch {
        setLoading(false);
      }
    })();

    return () => {
      disposed = true;
      if (animId) cancelAnimationFrame(animId);
      if (renderer) renderer.dispose();
    };
  }, [setMode]);

  const activeChObj = channels.find((c) => c.key === channel) || channels[0];

  const handleSelectSwatch = (item: SwatchItem) => {
    setChosen((prev) => ({ ...prev, [channel]: item }));
    apiRef.current.applyMaterial?.(channel, item);
  };

  return (
    <div className="rounded-[28px] overflow-hidden border border-stone-200 bg-white shadow-2xl text-[#141414]">
      {/* Slim Gallery Header */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3 bg-white">
        <div className="flex items-center gap-3">
          {theme.logoImage && (
            <img src={theme.logoImage} alt={theme.brandName} className="w-9 h-9 rounded-full object-cover border border-stone-200" />
          )}
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-stone-500">
              {theme.brandName} · CANLI 3D GALERİ STÜDYOSU
            </div>
            <div className="text-sm sm:text-base font-serif font-bold text-[#141414]">
              {setMode === 'prada' ? 'Yemek Odası 3D Konfigüratörü' : 'Koltuk Takımı 3D Konfigüratörü'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSetMode('prada')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-all ${
              setMode === 'prada' ? 'bg-[#141414] text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            🍽️ Yemek Odası 3D
          </button>
          <button
            type="button"
            onClick={() => setSetMode('bonbon')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-all ${
              setMode === 'bonbon' ? 'bg-[#141414] text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            🛋️ Koltuk Takımı 3D
          </button>
        </div>
      </div>

      {/* Pure White 3D Gallery Stage */}
      <div className="relative h-[420px] sm:h-[520px] bg-[#F7F7F6]">
        <div ref={hostRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F7F7F6]/90 gap-2 text-xs font-semibold text-stone-600 pointer-events-none">
            <Sparkles size={20} className="animate-spin text-stone-800" />
            <span>3D Stüdyo &amp; UHD PBR Dokular Yükleniyor...</span>
          </div>
        )}

        {/* Floating Minimalist Control Pill */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 border border-stone-200 shadow-md text-[11px] font-semibold">
          <button type="button" onClick={() => apiRef.current.rotate?.(45)} className="px-2.5 py-1 rounded-full hover:bg-stone-100 inline-flex items-center gap-1 cursor-pointer">
            <RotateCw size={12} /> 45° Döndür
          </button>
          <span className="w-px h-3.5 bg-stone-200" />
          <button type="button" onClick={() => apiRef.current.reset?.()} className="px-2.5 py-1 rounded-full hover:bg-stone-100 inline-flex items-center gap-1 cursor-pointer">
            <RefreshCw size={12} /> Sıfırla
          </button>
        </div>
      </div>

      {/* Bottom Swatch Drawer */}
      <div className="p-4 sm:p-5 border-t border-stone-200 bg-white space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {channels.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setChannel(c.key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                  channel === c.key
                    ? 'bg-[#141414] text-white border-[#141414]'
                    : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-400'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <a
            href={`https://wa.me/${theme.whatsappPhone}?text=${encodeURIComponent(
              `Merhaba ${theme.brandName}, 3D Stüdyoda seçtiğim kombin (${chosen[channel]?.name}) hakkında fiyat teklifi almak istiyorum.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
          >
            <MessageCircle size={13} /> Seçili Kombini WhatsApp&apos;tan İste
          </a>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-1">
          {activeChObj.palette.map((item) => {
            const isAct = chosen[channel]?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectSwatch(item)}
                className="flex flex-col items-center gap-1.5 w-[68px] flex-shrink-0 cursor-pointer group"
              >
                <div
                  className={`w-14 h-14 rounded-xl border-2 transition-all bg-cover bg-center ${
                    isAct ? 'border-[#141414] ring-2 ring-[#141414] ring-offset-2 scale-105' : 'border-stone-200 group-hover:border-stone-400'
                  }`}
                  style={
                    item.tex && (item.kind === 'marble' || item.kind === 'travertine' || item.kind === 'wood')
                      ? { backgroundImage: `url(${item.tex})` }
                      : item.hex === 'ORIG'
                      ? { background: 'linear-gradient(135deg,#F5F1EA,#D4C7B2,#8C7A63)' }
                      : { backgroundColor: item.hex }
                  }
                />
                <span className={`text-[10.5px] leading-tight text-center truncate w-full ${isAct ? 'font-extrabold text-[#141414]' : 'font-medium text-stone-600'}`}>
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
