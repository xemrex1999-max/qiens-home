"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  MessageCircle, ArrowDown, RotateCw, Eye, X, ChevronLeft, ChevronRight, Sparkles,
  Volume2, VolumeX, Music
} from 'lucide-react';
import Gallery3DStudio from '@/components/demo/Gallery3DStudio';
import { ALL_DEMO_THEMES } from '@/data/demoThemes';

const WA_PHONE = '905314602597';

interface PieceSpec {
  glb: string;
  targetWidth: number;
  offsetX: number;
  offsetZ: number;
  rotY: number;
}

interface RoomBayConfig {
  id: string;
  code: string;
  side: 'left' | 'right';
  name: string;
  series: string;
  price: string;
  dimensions: string;
  material: string;
  accentHex: string;
  wallHex: string;
  rugHex: string;
  xPos: number;
  zPos: number;
  artImage: string;
  pieces: PieceSpec[];
}

// 6 FULL DIVIDED SHOWROOM ROOMS — EACH WITH ITS OWN DESIGNER WALL PALETTE, BACKLIT LED COVE & RUG!
const ROOM_BAYS: RoomBayConfig[] = [
  {
    id: 'bonbon-salon',
    code: '01',
    side: 'left',
    name: 'Bonbon Oturma Odası Takımı',
    series: 'SOL BÖLÜM 01 · 3’LÜ + 2 BERJER + SEHPA',
    price: '84.500 ₺',
    dimensions: '3’lü: 245 cm · 2 Adet Berjer · Orta Sehpa',
    material: 'Pera Exclusive Bukle · Doğal Meşe Ayak',
    accentHex: '#E5CFA2',
    wallHex: '#8E5D3E',
    rugHex: '#e4ddd1',
    xPos: -6.8,
    zPos: 0,
    artImage: '/images/aliss/paris-sofa.jpg',
    pieces: [
      { glb: '/models/bonbon-3lu-koltuk.glb', targetWidth: 3.15, offsetX: -1.45, offsetZ: 0, rotY: Math.PI / 2 },
      { glb: '/models/bonbon-berjer.glb', targetWidth: 1.32, offsetX: 0.95, offsetZ: -1.75, rotY: -0.45 },
      { glb: '/models/bonbon-berjer.glb', targetWidth: 1.32, offsetX: 0.95, offsetZ: 1.75, rotY: -2.65 },
      { glb: '/models/limoon-orta-sehpa.glb', targetWidth: 1.42, offsetX: 0.35, offsetZ: 0, rotY: 0 },
    ],
  },
  {
    id: 'prada-yemek',
    code: '02',
    side: 'right',
    name: 'Prada Yemek Odası Takımı',
    series: 'SAĞ BÖLÜM 02 · MASA + 4 SANDALYE + KONSOL',
    price: '76.900 ₺',
    dimensions: 'Masa: 210×100 · Konsol: 215×48 · 4 Sandalye',
    material: 'Calacatta Mermer · Doğal Meşe · Bukle',
    accentHex: '#7CE3BE',
    wallHex: '#d5cab9',
    rugHex: '#cfc7b9',
    xPos: 6.8,
    zPos: 0,
    artImage: '/images/yemek_odasi.png',
    pieces: [
      { glb: '/models/prada-masa.glb', targetWidth: 2.35, offsetX: -0.4, offsetZ: 0, rotY: Math.PI / 2 },
      { glb: '/models/prada-sandalye.glb', targetWidth: 0.78, offsetX: -1.34, offsetZ: -0.58, rotY: Math.PI / 2 },
      { glb: '/models/prada-sandalye.glb', targetWidth: 0.78, offsetX: -1.34, offsetZ: 0.58, rotY: Math.PI / 2 },
      { glb: '/models/prada-sandalye.glb', targetWidth: 0.78, offsetX: 0.54, offsetZ: -0.58, rotY: -Math.PI / 2 },
      { glb: '/models/prada-sandalye.glb', targetWidth: 0.78, offsetX: 0.54, offsetZ: 0.58, rotY: -Math.PI / 2 },
      { glb: '/models/prada-konsol.glb', targetWidth: 2.25, offsetX: 2.35, offsetZ: 0, rotY: -Math.PI / 2 },
    ],
  },
  {
    id: 'freya-kose',
    code: '03',
    side: 'left',
    name: 'Freya Köşe & Berjer Takımı',
    series: 'SOL BÖLÜM 03 · L-KÖŞE + BERJER + SEHPA',
    price: '89.400 ₺',
    dimensions: 'Köşe: 320×260 cm · Berjer · Orta Sehpa',
    material: 'İthal Leke Tutmaz Keten · Gürgen İskelet',
    accentHex: '#F3B4BC',
    wallHex: '#3B4D44',
    rugHex: '#d8d2c6',
    xPos: -6.8,
    zPos: -11.5,
    artImage: '/images/aliss/rio-corner.jpg',
    pieces: [
      { glb: '/models/freya-kose-koltuk.glb', targetWidth: 3.75, offsetX: -0.85, offsetZ: -0.15, rotY: Math.PI / 2 },
      { glb: '/models/freya-berjer.glb', targetWidth: 1.3, offsetX: 1.45, offsetZ: 1.65, rotY: -2.2 },
      { glb: '/models/orta-sehpa.glb', targetWidth: 1.4, offsetX: 0.7, offsetZ: 0.15, rotY: 0 },
    ],
  },
  {
    id: 'oslo-yemek',
    code: '04',
    side: 'right',
    name: 'Oslo Yemek Odası & Konsol',
    series: 'SAĞ BÖLÜM 04 · MASA + 4 SANDALYE + KONSOL',
    price: '71.400 ₺',
    dimensions: 'Masa: 200×98 · Konsol: 210×46 · 4 Sandalye',
    material: 'Amerikan Ceviz · Mat Lake · İthal Kumaş',
    accentHex: '#A6C8FF',
    wallHex: '#4E4842',
    rugHex: '#dfd8cc',
    xPos: 6.8,
    zPos: -11.5,
    artImage: '/images/aliss/oscar-col.jpg',
    pieces: [
      { glb: '/models/oslo-masa.glb', targetWidth: 2.3, offsetX: -0.4, offsetZ: 0, rotY: Math.PI / 2 },
      { glb: '/models/oslo-sandalye.glb', targetWidth: 0.78, offsetX: -1.34, offsetZ: -0.58, rotY: Math.PI / 2 },
      { glb: '/models/oslo-sandalye.glb', targetWidth: 0.78, offsetX: -1.34, offsetZ: 0.58, rotY: Math.PI / 2 },
      { glb: '/models/oslo-sandalye.glb', targetWidth: 0.78, offsetX: 0.54, offsetZ: -0.58, rotY: -Math.PI / 2 },
      { glb: '/models/oslo-sandalye.glb', targetWidth: 0.78, offsetX: 0.54, offsetZ: 0.58, rotY: -Math.PI / 2 },
      { glb: '/models/oslo-konsol.glb', targetWidth: 2.2, offsetX: 2.35, offsetZ: 0, rotY: -Math.PI / 2 },
    ],
  },
  {
    id: 'diva-salon',
    code: '05',
    side: 'left',
    name: 'Diva Köşe & Salon Takımı',
    series: 'SOL BÖLÜM 05 · KÖŞE + BERJER + SEHPA',
    price: '92.000 ₺',
    dimensions: 'Köşe: 315×255 cm · Diva Berjer · Sehpa',
    material: 'Pera Exclusive Şönil · Masif Ceviz',
    accentHex: '#E5CFA2',
    wallHex: '#5B2B33',
    rugHex: '#e2dbd0',
    xPos: -6.8,
    zPos: -23,
    artImage: '/images/aliss/oscar-corner.jpg',
    pieces: [
      { glb: '/models/diva-kose-koltuk.glb', targetWidth: 3.75, offsetX: -0.85, offsetZ: -0.1, rotY: Math.PI / 2 },
      { glb: '/models/diva-berjer.glb', targetWidth: 1.3, offsetX: 1.45, offsetZ: 1.6, rotY: -2.1 },
      { glb: '/models/limoon-orta-sehpa.glb', targetWidth: 1.4, offsetX: 0.65, offsetZ: 0.1, rotY: 0 },
    ],
  },
  {
    id: 'elit-yatak',
    code: '06',
    side: 'right',
    name: 'Elit Yatak Odası Tam Takımı',
    series: 'SAĞ BÖLÜM 06 · KARYOLA + GARDIROP + ŞİFONYER',
    price: '75.600 ₺',
    dimensions: 'Karyola 160×200 · 6 Kapaklı Gardırop · Komodinler',
    material: 'Mat Lake Gövde · Döşemeli Bukle Başlık',
    accentHex: '#D9C5A0',
    wallHex: '#262F3D',
    rugHex: '#d5cec2',
    xPos: 6.8,
    zPos: -23,
    artImage: '/images/elite-bedroom-user.jpg',
    pieces: [
      { glb: '/models/yatak-odasi-tam-takim.glb', targetWidth: 4.3, offsetX: 0.3, offsetZ: 0, rotY: -Math.PI / 2 },
    ],
  },
];

type MaterialChannel = 'all' | 'fabric' | 'wood' | 'top';

const CHANNEL_SWATCHES: Record<MaterialChannel, { name: string; hex: string | null; rough?: number; metal?: number; dot: string }[]> = {
  all: [
    { name: 'Orijinal', hex: null, dot: 'linear-gradient(135deg,#fff,#777)' },
    { name: 'Şampanya Krem', hex: '#EDE4D3', rough: 0.94, metal: 0.02, dot: '#EDE4D3' },
    { name: 'Karamel Vizon', hex: '#A77B56', rough: 0.94, metal: 0.02, dot: '#A77B56' },
    { name: 'Bordo Kadife', hex: '#721E2B', rough: 0.96, metal: 0.02, dot: '#721E2B' },
    { name: 'Zümrüt Yeşili', hex: '#1B5240', rough: 0.96, metal: 0.02, dot: '#1B5240' },
    { name: 'Gece Antrasit', hex: '#2B2F38', rough: 0.94, metal: 0.04, dot: '#2B2F38' },
  ],
  fabric: [
    { name: 'Orijinal', hex: null, dot: 'linear-gradient(135deg,#fff,#777)' },
    { name: 'Pera Krem Bukle', hex: '#EFE8DC', rough: 1.0, metal: 0.0, dot: '#EFE8DC' },
    { name: 'Pera Şampanya', hex: '#DFD2BD', rough: 1.0, metal: 0.0, dot: '#DFD2BD' },
    { name: 'Pera Karamel', hex: '#A77951', rough: 1.0, metal: 0.0, dot: '#A77951' },
    { name: 'Pera Vizon', hex: '#8E7D6E', rough: 1.0, metal: 0.0, dot: '#8E7D6E' },
    { name: 'Pera Taş Grisi', hex: '#94979A', rough: 1.0, metal: 0.0, dot: '#94979A' },
    { name: 'Pera Bordo', hex: '#6F1E2A', rough: 1.0, metal: 0.0, dot: '#6F1E2A' },
    { name: 'Pera Zümrüt', hex: '#184A3A', rough: 1.0, metal: 0.0, dot: '#184A3A' },
    { name: 'Pera Antrasit', hex: '#2D3138', rough: 1.0, metal: 0.0, dot: '#2D3138' },
  ],
  wood: [
    { name: 'Orijinal', hex: null, dot: 'linear-gradient(135deg,#fff,#777)' },
    { name: 'Doğal Meşe', hex: '#C4A278', rough: 0.68, metal: 0.04, dot: '#C4A278' },
    { name: 'Amerikan Ceviz', hex: '#5D3B24', rough: 0.64, metal: 0.05, dot: '#5D3B24' },
    { name: 'Krem Lake', hex: '#F1EBE1', rough: 0.32, metal: 0.05, dot: '#F1EBE1' },
    { name: 'Mat Siyah', hex: '#1B1C20', rough: 0.55, metal: 0.25, dot: '#1B1C20' },
    { name: 'Fırçalı Gold', hex: '#C9A25B', rough: 0.28, metal: 0.85, dot: '#C9A25B' },
  ],
  top: [
    { name: 'Orijinal', hex: null, dot: 'linear-gradient(135deg,#fff,#777)' },
    { name: 'Calacatta Mermer', hex: '#F4F2EE', rough: 0.18, metal: 0.06, dot: '#F4F2EE' },
    { name: 'Nero Marquina', hex: '#191A1D', rough: 0.16, metal: 0.08, dot: '#191A1D' },
    { name: 'Rosso Levanto', hex: '#5E2028', rough: 0.18, metal: 0.06, dot: '#5E2028' },
    { name: 'Traverten Taş', hex: '#D8C7AE', rough: 0.48, metal: 0.03, dot: '#D8C7AE' },
    { name: 'Doğal Ceviz', hex: '#5B3A23', rough: 0.52, metal: 0.04, dot: '#5B3A23' },
  ],
};

const AMBIENT_TRACKS = [
  { name: 'Milano Lounge', chords: [[261.63, 329.63, 392.0, 493.88], [220.0, 261.63, 329.63, 392.0], [174.61, 220.0, 261.63, 329.63], [196.0, 246.94, 293.66, 392.0]] },
  { name: 'İnegöl Atelier Jazz', chords: [[293.66, 349.23, 440.0, 523.25], [196.0, 246.94, 293.66, 349.23], [261.63, 329.63, 392.0, 493.88], [220.0, 261.63, 329.63, 440.0]] },
  { name: 'Gece Galerisi', chords: [[196.0, 293.66, 392.0, 440.0], [164.81, 246.94, 329.63, 392.0], [174.61, 261.63, 349.23, 440.0], [146.83, 220.0, 293.66, 349.23]] },
];

// Camera tour starts OUTSIDE on the glossy dark AVM marble corridor (z=+20.5) facing the full tall SELIS-style backlit facade & signboard!
const STOPS = [
  { label: 'MAĞAZA ÖNÜ', pos: [0, 3.6, 20.5], look: [0, 3.4, 7.5] },
  { label: '01 SALON', pos: [-0.8, 1.95, 2.6], look: [-6.8, 0.85, 0] },
  { label: '02 YEMEK', pos: [0.8, 1.95, 2.6], look: [6.8, 0.85, 0] },
  { label: '03 KÖŞE', pos: [-0.8, 1.95, -8.8], look: [-6.8, 0.85, -11.5] },
  { label: '04 OSLO', pos: [0.8, 1.95, -8.8], look: [6.8, 0.85, -11.5] },
  { label: '05 DİVA', pos: [-0.8, 1.95, -20.3], look: [-6.8, 0.85, -23] },
  { label: '06 YATAK', pos: [0.8, 2.05, -20.3], look: [6.8, 0.95, -23] },
];

// High-res laser-cut perforated white architectural panel texture (exact SELIS Mobilyum AVM facade!)
function createPerforatedFacadeTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#ece9e2';
  ctx.fillRect(0, 0, 1024, 512);
  // Subtle perforated geometric dot matrix pattern
  ctx.fillStyle = 'rgba(42, 40, 38, 0.36)';
  for (let y = 10; y < 512; y += 14) {
    for (let x = 10; x < 1024; x += 14) {
      const r = ((x + y) % 28 === 0) ? 2.4 : 1.3;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Crisp architectural panel seam grid (6 columns x 3 rows)
  ctx.strokeStyle = 'rgba(30, 28, 26, 0.55)';
  ctx.lineWidth = 3;
  for (let col = 0; col <= 6; col++) {
    const px = Math.round((col * 1024) / 6);
    ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, 512); ctx.stroke();
  }
  for (let row = 0; row <= 3; row++) {
    const py = Math.round((row * 512) / 3);
    ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(1024, py); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Soft radial contact shadow texture — grounds every 3D furniture piece like a V-Ray/Cycles render at 60 FPS!
function createSoftShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 124);
  grad.addColorStop(0, 'rgba(15, 12, 10, 0.42)');
  grad.addColorStop(0.55, 'rgba(15, 12, 10, 0.18)');
  grad.addColorStop(1, 'rgba(15, 12, 10, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

// Realistic feathered warm LED floor-wash gradient (Zero hard tape-line edges!)
function createLedWashTexture(flipLeftToRight: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 32;
  const ctx = c.getContext('2d')!;
  const grad = flipLeftToRight
    ? ctx.createLinearGradient(0, 0, 256, 0)
    : ctx.createLinearGradient(256, 0, 0, 0);
  grad.addColorStop(0.0, 'rgba(255, 222, 165, 0.42)');
  grad.addColorStop(0.22, 'rgba(255, 214, 148, 0.18)');
  grad.addColorStop(0.58, 'rgba(255, 204, 130, 0.05)');
  grad.addColorStop(1.0, 'rgba(255, 200, 120, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 32);
  return new THREE.CanvasTexture(c);
}

function createStorefrontSignTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 384;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#090a0c';
  ctx.fillRect(0, 0, 1024, 384);
  ctx.shadowColor = 'rgba(255,255,255,0.65)';
  ctx.shadowBlur = 24;
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 112px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('AURA LUXE', 512, 215);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#E5CFA2';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('İNEGÖL MOBİLYUM AVM', 512, 295);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStoreNumberTexture(num: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 256);
  ctx.beginPath();
  ctx.arc(128, 128, 112, 0, Math.PI * 2);
  ctx.fillStyle = '#ece6db';
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#9c5a3c';
  ctx.stroke();
  ctx.fillStyle = '#4a2618';
  ctx.font = 'bold 96px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(num, 128, 134);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRoomPlaqueTexture(code: string, title: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 200;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#141210';
  ctx.fillRect(0, 0, 1024, 200);
  ctx.strokeStyle = '#C9A25B';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 1008, 184);
  ctx.fillStyle = '#E5CFA2';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`REYON ${code}`, 512, 66);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText(title.toUpperCase(), 512, 148);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function smoothstep(t: number) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

export default function AuraLuxeCinemaSite() {
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const [loadedPieces, setLoadedPieces] = useState<number>(0);
  const totalPieces = ROOM_BAYS.reduce((acc, b) => acc + b.pieces.length, 0);
  const [activeStop, setActiveStop] = useState<number>(0);
  const [scrollProg, setScrollProg] = useState<number>(0);
  const [inspectBayIdx, setInspectBayIdx] = useState<number | null>(null);
  const [inspectPanelOpen, setInspectPanelOpen] = useState<boolean>(false);
  const [activeChannel, setActiveChannel] = useState<MaterialChannel>('all');
  const [selectedPaintIdx, setSelectedPaintIdx] = useState<number>(0);
  const [musicOn, setMusicOn] = useState<boolean>(false);
  const [trackIdx, setTrackIdx] = useState<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<number | null>(null);

  const scrollNormRef = useRef<number>(0);
  const inspectBayRef = useRef<number | null>(null);
  const orbitRef = useRef<{ theta: number; phi: number; radius: number; dragging: boolean; lastX: number; lastY: number }>({
    theta: 0.65,
    phi: 1.15,
    radius: 5.1,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  const bayObjectsRef = useRef<{
    group: THREE.Group | null;
    origColors: Map<THREE.Mesh, THREE.Color>;
  }[]>(ROOM_BAYS.map(() => ({ group: null, origColors: new Map() })));

  // 3-Track Luxury Showroom Ambient Music Engine
  useEffect(() => {
    if (!musicOn) {
      if (musicTimerRef.current) window.clearInterval(musicTimerRef.current);
      musicTimerRef.current = null;
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      return;
    }
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;
    const master = ctx.createGain();
    master.gain.value = 0.08;
    master.connect(ctx.destination);

    let step = 0;
    const playChord = () => {
      if (!audioCtxRef.current) return;
      const track = AMBIENT_TRACKS[trackIdx % AMBIENT_TRACKS.length];
      const freqs = track.chords[step % track.chords.length];
      const now = ctx.currentTime;
      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.22 / freqs.length, now + 0.6);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);
        osc.connect(gain);
        gain.connect(master);
        osc.start(now);
        osc.stop(now + 3.5);
      });
      step += 1;
    };

    playChord();
    musicTimerRef.current = window.setInterval(playChord, 3200);

    return () => {
      if (musicTimerRef.current) window.clearInterval(musicTimerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [musicOn, trackIdx]);

  useEffect(() => {
    inspectBayRef.current = inspectBayIdx;
    if (inspectBayIdx !== null) {
      const bay = ROOM_BAYS[inspectBayIdx];
      orbitRef.current.theta = bay.side === 'left' ? 1.05 : -1.05;
      orbitRef.current.phi = 1.15;
      orbitRef.current.radius = 5.1;
      setSelectedPaintIdx(0);
    }
  }, [inspectBayIdx]);

  // MAIN THREE.JS REALISTIC 22M WIDE, 6-ROOM İNEGÖL MOBİLYUM AVM SHOWROOM
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#dfd9ce');
    scene.fog = new THREE.FogExp2('#dfd9ce', 0.008);

    const isMobile = window.innerWidth < 860;
    const camera = new THREE.PerspectiveCamera(isMobile ? 58 : 46, window.innerWidth / window.innerHeight, 0.1, 160);
    camera.position.set(0, isMobile ? 3.4 : 3.6, isMobile ? 24.5 : 20.5);

    // ALWAYS enable antialias: true so furniture edges are razor-smooth on BOTH iPhone and Desktop!
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.85 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    renderer.shadowMap.enabled = !isMobile;
    if (!isMobile) renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = isMobile ? 0.65 : 0.78;

    // Balanced Museum-Grade Gallery Lighting (Rich 3D folds & wood grain — zero washed-out white blowouts!)
    scene.add(new THREE.HemisphereLight('#fff8ed', '#6e6459', isMobile ? 0.92 : 0.82));
    const sunKey = new THREE.DirectionalLight('#fff4e0', 1.15);
    sunKey.position.set(10, 22, 18);
    scene.add(sunKey);
    const fillLight = new THREE.DirectionalLight('#dfe8f5', 0.35);
    fillLight.position.set(-12, 10, -14);
    scene.add(fillLight);

    // REAL 1024x1024 UHD PHOTOGRAPHED ARCHITECTURAL TEXTURES (NO FAKE PROCEDURAL TOYS!)
    const texLoader = new THREE.TextureLoader();
    const loadRepeatTex = (url: string, rx: number, ry: number) => {
      const t = texLoader.load(url);
      t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(rx, ry);
      return t;
    };

    const calacattaFloorTex = loadRepeatTex('/textures/calacatta-marble.jpg', 2, 14);
    const oakFloorTex = loadRepeatTex('/textures/natural-oak.jpg', 3, 3);
    const travertineWallTex = loadRepeatTex('/textures/travertine.jpg', 10, 2);
    const walnutSlatTex = loadRepeatTex('/textures/american-walnut.jpg', 1, 2);
    const neroFacadeTex = loadRepeatTex('/textures/nero-marquina.jpg', 4, 2);
    const rugBoucleTex = loadRepeatTex('/textures/boucle-fabric.jpg', 4, 4);

    const travertineWallMat = new THREE.MeshStandardMaterial({ map: travertineWallTex, roughness: 0.78, metalness: 0.04 });
    const walnutMat = new THREE.MeshStandardMaterial({ map: walnutSlatTex, roughness: 0.56, metalness: 0.06 });
    const neroMat = new THREE.MeshStandardMaterial({ map: neroFacadeTex, roughness: 0.24, metalness: 0.25 });
    const brassMat = new THREE.MeshStandardMaterial({ color: '#c9a25b', roughness: 0.28, metalness: 0.85 });
    const warmLightMat = new THREE.MeshBasicMaterial({ color: '#fff4df' });

    const darkGraniteWallMat = new THREE.MeshStandardMaterial({ map: neroFacadeTex, color: '#3b3e45', roughness: 0.52, metalness: 0.18 });

    // 1. INSIDE DARK NERO MARBLE / CHARCOAL GRANITE PROMENADE FLOOR + OUTSIDE GLOSSY DARK EMPERADOR AVM CORRIDOR
    const insideFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 42),
      new THREE.MeshStandardMaterial({ map: neroFacadeTex, color: '#2b2d32', roughness: 0.16, metalness: 0.28 })
    );
    insideFloor.rotation.x = -Math.PI / 2;
    insideFloor.position.set(0, 0, -13.5);
    insideFloor.receiveShadow = true;
    scene.add(insideFloor);

    // Glossy Dark Emperador/Nero Marble AVM Corridor Floor right outside the glass storefront!
    const avmCorridorFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 26),
      new THREE.MeshStandardMaterial({ map: neroFacadeTex, color: '#222429', roughness: 0.12, metalness: 0.35 })
    );
    avmCorridorFloor.rotation.x = -Math.PI / 2;
    avmCorridorFloor.position.set(0, 0.002, 20.5);
    avmCorridorFloor.receiveShadow = true;
    scene.add(avmCorridorFloor);

    // Diagonal Golden Travertine Accent Inlay Strip across the AVM Corridor (exact SELIS floor detail!)
    const corridorInlay = new THREE.Mesh(
      new THREE.PlaneGeometry(32, 0.72),
      new THREE.MeshStandardMaterial({ map: travertineWallTex, roughness: 0.2, metalness: 0.18 })
    );
    corridorInlay.rotation.x = -Math.PI / 2;
    corridorInlay.rotation.z = -0.14;
    corridorInlay.position.set(0, 0.006, 13.5);
    scene.add(corridorInlay);

    // 2. FULL ENCLOSED STORE OUTER & BACK WALLS IN DARK ARCHITECTURAL GRANITE + BRIGHT CEILING
    const darkAluminumMat = new THREE.MeshStandardMaterial({ color: '#141518', roughness: 0.35, metalness: 0.78 });
    const leftOuterWall = new THREE.Mesh(new THREE.PlaneGeometry(40, 6.6), darkGraniteWallMat);
    leftOuterWall.position.set(-11.5, 3.3, -11.5);
    leftOuterWall.rotation.y = Math.PI / 2;
    scene.add(leftOuterWall);

    const rightOuterWall = new THREE.Mesh(new THREE.PlaneGeometry(40, 6.6), darkGraniteWallMat);
    rightOuterWall.position.set(11.5, 3.3, -11.5);
    rightOuterWall.rotation.y = -Math.PI / 2;
    scene.add(rightOuterWall);

    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(23.5, 6.6), darkGraniteWallMat);
    backWall.position.set(0, 3.3, -30.5);
    scene.add(backWall);

    // SHOWSTOPPING ARCHITECTURAL FOCAL BACK WALL (Calacatta Marble Center Slab + Full-Height Walnut Slats + Warm Backlight!)
    const backFocalSlab = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 5.4, 0.22),
      new THREE.MeshStandardMaterial({ map: calacattaFloorTex, roughness: 0.25, metalness: 0.12 })
    );
    backFocalSlab.position.set(0, 2.85, -30.25);
    scene.add(backFocalSlab);
    // Warm golden halo behind the focal marble slab
    const backHalo = new THREE.Mesh(new THREE.PlaneGeometry(6.0, 5.65), warmLightMat);
    backHalo.position.set(0, 2.85, -30.39);
    scene.add(backHalo);
    // Flanking walnut acoustic slats on left & right of focal marble slab
    for (let bx = -5.6; bx <= 5.6; bx += 0.34) {
      if (Math.abs(bx) < 3.1) continue;
      const bSlat = new THREE.Mesh(new THREE.BoxGeometry(0.11, 5.6, 0.16), walnutMat);
      bSlat.position.set(bx, 2.9, -30.3);
      scene.add(bSlat);
    }
    const backPlaque = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 1.35),
      new THREE.MeshBasicMaterial({ map: createStorefrontSignTexture() })
    );
    backPlaque.position.set(0, 3.25, -30.12);
    scene.add(backPlaque);

    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 42),
      new THREE.MeshStandardMaterial({ color: '#f2ede4', roughness: 0.92 })
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 6.4, -12.5);
    scene.add(ceiling);

    // Realistic Black Track Spotlight Rails (Ray Spot) running along the ceiling — exact Mobilyum AVM lighting!
    [-6.8, 0, 6.8].forEach((tx) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 36), darkAluminumMat);
      rail.position.set(tx, 6.26, -11.5);
      scene.add(rail);
      for (let sz = 4; sz >= -27; sz -= 3.5) {
        const spotBody = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.18, 12), darkAluminumMat);
        spotBody.position.set(tx, 6.12, sz);
        spotBody.rotation.x = 0.25;
        scene.add(spotBody);
        const spotLens = new THREE.Mesh(new THREE.CircleGeometry(0.05, 10), warmLightMat);
        spotLens.position.set(tx, 6.03, sz + 0.02);
        spotLens.rotation.x = Math.PI / 2 + 0.25;
        scene.add(spotLens);
      }
    });

    // 3. EXACT SELIS-STYLE MOBİLYUM AVM STOREFRONT FACADE AT ENTRANCE (z = +7.5)!
    const facadeGroup = new THREE.Group();
    facadeGroup.position.set(0, 0, 7.5);
    scene.add(facadeGroup);

    // Tall Backlit Perforated White Architectural Upper Facade (y = 4.55 to 9.45)
    const perfTex = createPerforatedFacadeTexture();
    const upperFacade = new THREE.Mesh(
      new THREE.BoxGeometry(22.6, 4.9, 0.35),
      new THREE.MeshStandardMaterial({ map: perfTex, roughness: 0.45, metalness: 0.15 })
    );
    upperFacade.position.set(0, 7.0, 0);
    facadeGroup.add(upperFacade);

    // Warm LED Perimeter Cove Glow framing the Perforated Upper Facade (top, left, right!)
    const topLed = new THREE.Mesh(new THREE.BoxGeometry(22.8, 0.08, 0.12), warmLightMat);
    topLed.position.set(0, 9.48, 0.16);
    facadeGroup.add(topLed);
    [-11.35, 11.35].forEach((lx) => {
      const sideLed = new THREE.Mesh(new THREE.BoxGeometry(0.08, 9.5, 0.12), warmLightMat);
      sideLed.position.set(lx, 4.75, 0.16);
      facadeGroup.add(sideLed);
    });

    // Centered Sleek Matte-Black Illuminated Lightbox Signboard ("AURA LUXE")
    const signFrame = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.35, 0.28), darkAluminumMat);
    signFrame.position.set(0, 6.65, 0.24);
    facadeGroup.add(signFrame);
    const signTex = createStorefrontSignTexture();
    const signboard = new THREE.Mesh(
      new THREE.PlaneGeometry(6.35, 1.98),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    signboard.position.set(0, 6.65, 0.4);
    facadeGroup.add(signboard);

    // Round Brushed-Brass Store Number Medallion ("85") centered right above the entrance doors!
    const numTex = createStoreNumberTexture('85');
    const numBadge = new THREE.Mesh(
      new THREE.CircleGeometry(0.36, 32),
      new THREE.MeshBasicMaterial({ map: numTex, transparent: true })
    );
    numBadge.position.set(0, 4.98, 0.24);
    facadeGroup.add(numBadge);

    // Slim Black Anodized Aluminum Storefront Mullions framing Left Vitrine, Center Doors & Right Vitrine
    [-11.2, -3.1, 3.1, 11.2].forEach((cx) => {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.55, 0.22), darkAluminumMat);
      mullion.position.set(cx, 2.275, 0);
      facadeGroup.add(mullion);
    });
    const transomBar = new THREE.Mesh(new THREE.BoxGeometry(22.6, 0.18, 0.24), darkAluminumMat);
    transomBar.position.set(0, 4.52, 0);
    facadeGroup.add(transomBar);

    // Crystal-Clear Glass Vitrine Show Windows (Lightweight StandardMaterial — 5x faster than transmission on mobile!)
    const glassMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.15,
      roughness: 0.06,
      metalness: 0.25,
      depthWrite: false,
    });
    [-7.15, 7.15].forEach((gx) => {
      const pane = new THREE.Mesh(new THREE.BoxGeometry(7.9, 4.45, 0.06), glassMat);
      pane.position.set(gx, 2.22, 0);
      facadeGroup.add(pane);
    });

    // Sliding Automatic Double Glass Entrance Doors
    const leftDoor = new THREE.Mesh(new THREE.BoxGeometry(2.95, 4.42, 0.06), glassMat);
    leftDoor.position.set(-1.5, 2.21, 0.06);
    const leftDoorEdge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.42, 0.1), darkAluminumMat);
    leftDoorEdge.position.set(1.44, 0, 0);
    leftDoor.add(leftDoorEdge);
    facadeGroup.add(leftDoor);

    const rightDoor = new THREE.Mesh(new THREE.BoxGeometry(2.95, 4.42, 0.06), glassMat);
    rightDoor.position.set(1.5, 2.21, 0.06);
    const rightDoorEdge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 4.42, 0.1), darkAluminumMat);
    rightDoorEdge.position.set(-1.44, 0, 0);
    rightDoor.add(rightDoorEdge);
    facadeGroup.add(rightDoor);

    // 4. REAL WALNUT ACOUSTIC ROOM PARTITION WALLS WITH DARK GRANITE BASE SEPARATING FRONT / MIDDLE / BACK ROOMS!
    [-5.75, -17.25].forEach((dz) => {
      [-7.2, 7.2].forEach((dx) => {
        const divWall = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.35, 0.22), darkGraniteWallMat);
        divWall.position.set(dx, 0.675, dz);
        scene.add(divWall);
        for (let sx = -3.8; sx <= 3.8; sx += 0.34) {
          const slat = new THREE.Mesh(new THREE.BoxGeometry(0.09, 4.8, 0.14), walnutMat);
          slat.position.set(dx + sx, 3.1, dz);
          scene.add(slat);
        }
      });
    });

    // 5. BUILD ALL 6 DIVIDED ROOM BAYS WITH REAL UHD OAK FLOORING, WOVEN RUGS, FRAMED PHOTOS & 3D FURNITURE!
    const loader = new GLTFLoader();
    const gltfCache = new Map<string, Promise<THREE.Group>>();
    const loadCachedGlb = (url: string): Promise<THREE.Group> => {
      if (!gltfCache.has(url)) {
        gltfCache.set(
          url,
          new Promise((resolve, reject) => {
            loader.load(url, (gltf) => resolve(gltf.scene), undefined, reject);
          })
        );
      }
      return gltfCache.get(url)!.then((orig) => orig.clone(true));
    };

    const oakFloorMat = new THREE.MeshStandardMaterial({ map: oakFloorTex, roughness: 0.45, metalness: 0.05 });
    const rugMat = new THREE.MeshStandardMaterial({ map: rugBoucleTex, color: '#d7cfc2', roughness: 0.96, metalness: 0.0 });

    // Smooth Feathered Warm LED Floor-Wash Gradient along BOTH sides of the dark Nero walkway (NO hard stripes!)
    const ledWashL = createLedWashTexture(true);
    const ledWashR = createLedWashTexture(false);
    [-2.46, 2.46].forEach((lx) => {
      const isLeft = lx < 0;
      const floorLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 36.2), warmLightMat);
      floorLed.position.set(lx, 0.04, -11.5);
      scene.add(floorLed);

      const spill = new THREE.Mesh(
        new THREE.PlaneGeometry(1.05, 36.2),
        new THREE.MeshBasicMaterial({
          map: isLeft ? ledWashL : ledWashR,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      spill.rotation.x = -Math.PI / 2;
      spill.position.set(lx + (isLeft ? 0.52 : -0.52), 0.009, -11.5);
      scene.add(spill);

      const stepTrim = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.13, 36.2), brassMat);
      stepTrim.position.set(lx + (isLeft ? -0.04 : 0.04), 0.075, -11.5);
      scene.add(stepTrim);
    });

    // Dark Architectural Portal Frame leading into the back boutique showroom section (Twins Life Photo 2!)
    const backPortalTop = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.24, 0.32), darkAluminumMat);
    backPortalTop.position.set(0, 5.2, -17.25);
    scene.add(backPortalTop);
    [-2.5, 2.5].forEach((px) => {
      const pPost = new THREE.Mesh(new THREE.BoxGeometry(0.22, 5.2, 0.32), darkAluminumMat);
      pPost.position.set(px, 2.6, -17.25);
      scene.add(pPost);
    });

    const softShadowTex = createSoftShadowTexture();
    const softShadowMat = new THREE.MeshBasicMaterial({
      map: softShadowTex,
      transparent: true,
      depthWrite: false,
    });
    const smokedBronzeMirrorMat = new THREE.MeshStandardMaterial({
      color: '#5a4a3c',
      roughness: 0.08,
      metalness: 0.92,
    });

    ROOM_BAYS.forEach((bay, idx) => {
      const bayGroup = new THREE.Group();
      bayGroup.position.set(bay.xPos, 0, bay.zPos);
      scene.add(bayGroup);
      bayObjectsRef.current[idx].group = bayGroup;

      // ELEVATED 14cm Natural Oak Showroom Platform (Clean 1cm gap above y=0 marble floor -> ZERO Z-fighting!)
      const roomOak = new THREE.Mesh(new THREE.BoxGeometry(8.56, 0.13, 10.5), oakFloorMat);
      roomOak.position.set(0, 0.085, 0);
      roomOak.receiveShadow = true;
      bayGroup.add(roomOak);

      // Real Bouclé Woven Area Rug sitting cleanly at y=0.165 (Zero coplanar flicker!)
      const rug = new THREE.Mesh(
        new THREE.BoxGeometry(6.0, 0.02, 6.0),
        new THREE.MeshStandardMaterial({ map: rugBoucleTex, color: bay.rugHex, roughness: 0.96, metalness: 0.0 })
      );
      rug.position.set(0, 0.165, 0);
      rug.receiveShadow = true;
      bayGroup.add(rug);

      // DISTINCT DESIGNER FEATURE WALL PANEL PER ROOM + WARM INDIRECT LED COVE STRIPS
      const wallSign = bay.side === 'left' ? -1 : 1;
      const featureWall = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 5.6, 9.8),
        new THREE.MeshStandardMaterial({ color: bay.wallHex, roughness: 0.86, metalness: 0.04 })
      );
      featureWall.position.set(wallSign * 4.62, 2.8, 0);
      bayGroup.add(featureWall);

      // Warm Architectural Backlit LED Cove Strips crowning & flanking each room's feature wall
      const topCove = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 9.6), warmLightMat);
      topCove.position.set(wallSign * 4.52, 5.58, 0);
      bayGroup.add(topCove);
      [-4.82, 4.82].forEach((cz) => {
        const sideCove = new THREE.Mesh(new THREE.BoxGeometry(0.06, 5.4, 0.06), warmLightMat);
        sideCove.position.set(wallSign * 4.52, 2.8, cz);
        bayGroup.add(sideCove);
      });

      // 6 COMPLETELY UNIQUE WALL DECORATION DESIGNS (ZERO REPEATED WALLS ACROSS ALL 6 ROOMS!)
      const artTex = texLoader.load(bay.artImage);
      artTex.colorSpace = THREE.SRGBColorSpace;
      const wallFaceX = wallSign * 4.48;
      const faceRotY = wallSign === -1 ? Math.PI / 2 : -Math.PI / 2;

      if (idx === 0) {
        // BAY 01 (Bonbon Salon): 3 Sculptural Cream Relief Arch Panels (exact SELIS left vitrine look!)
        const reliefMat = new THREE.MeshStandardMaterial({ color: '#ede7dc', roughness: 0.72 });
        [-1.9, 0, 1.9].forEach((rz) => {
          const panel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.4, 1.45), reliefMat);
          panel.position.set(wallFaceX, 2.55, rz);
          bayGroup.add(panel);
          const archRim = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.48, 0.05), brassMat);
          archRim.position.set(wallFaceX - wallSign * 0.04, 2.55, rz + 0.74);
          bayGroup.add(archRim);
        });
      } else if (idx === 1) {
        // BAY 02 (Prada Yemek): Twins Life Signature Horizontal Smoked-Bronze Mirror Band + Vertical Warm LED Slits!
        const mirrorBand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.35, 8.8), smokedBronzeMirrorMat);
        mirrorBand.position.set(wallFaceX, 2.35, 0);
        bayGroup.add(mirrorBand);
        [-2.8, 0, 2.8].forEach((lz) => {
          const ledSlit = new THREE.Mesh(new THREE.BoxGeometry(0.05, 4.8, 0.045), warmLightMat);
          ledSlit.position.set(wallFaceX - wallSign * 0.03, 2.9, lz);
          bayGroup.add(ledSlit);
        });
      } else if (idx === 2) {
        // BAY 03 (Freya Köşe): Floating Backlit Walnut Gallery Shelves + Framed Art
        [1.75, 2.75, 3.75].forEach((sy) => {
          const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 3.8), walnutMat);
          shelf.position.set(wallFaceX - wallSign * 0.14, sy, 0);
          bayGroup.add(shelf);
          const shelfLed = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, 3.6), warmLightMat);
          shelfLed.position.set(wallFaceX - wallSign * 0.04, sy - 0.05, 0);
          bayGroup.add(shelfLed);
        });
      } else if (idx === 3) {
        // BAY 04 (Oslo Yemek): Triptych 3-Piece Synchronized Gold-Framed Gallery Art
        [-1.85, 0, 1.85].forEach((tz) => {
          const f = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.9, 1.35), brassMat);
          f.position.set(wallFaceX, 2.7, tz);
          bayGroup.add(f);
          const p = new THREE.Mesh(new THREE.PlaneGeometry(1.22, 1.76), new THREE.MeshBasicMaterial({ map: artTex }));
          p.position.set(wallFaceX - wallSign * 0.05, 2.7, tz);
          p.rotation.y = faceRotY;
          bayGroup.add(p);
        });
      } else if (idx === 4) {
        // BAY 05 (Diva Salon): Floor-to-Ceiling Walnut & Brass Architectural Grid + Center Canvas
        for (let gz = -3.4; gz <= 3.4; gz += 0.68) {
          const gBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 4.6, 0.08), walnutMat);
          gBar.position.set(wallFaceX, 2.7, gz);
          bayGroup.add(gBar);
        }
        const f = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.9, 2.8), brassMat);
        f.position.set(wallFaceX - wallSign * 0.05, 2.7, 0);
        bayGroup.add(f);
        const p = new THREE.Mesh(new THREE.PlaneGeometry(2.64, 1.74), new THREE.MeshBasicMaterial({ map: artTex }));
        p.position.set(wallFaceX - wallSign * 0.11, 2.7, 0);
        p.rotation.y = faceRotY;
        bayGroup.add(p);
      } else {
        // BAY 06 (Elit Yatak): Panoramic Hotel-Suite Backlit Geometric Wall Panel with Gold LED Stripes
        const suitePanel = new THREE.Mesh(
          new THREE.BoxGeometry(0.1, 3.4, 5.2),
          new THREE.MeshStandardMaterial({ map: rugBoucleTex, color: '#394354', roughness: 0.92 })
        );
        suitePanel.position.set(wallFaceX, 2.35, 0);
        bayGroup.add(suitePanel);
        [-2.62, 0, 2.62].forEach((lz) => {
          const gLed = new THREE.Mesh(new THREE.BoxGeometry(0.05, 3.5, 0.05), warmLightMat);
          gLed.position.set(wallFaceX - wallSign * 0.06, 2.35, lz);
          bayGroup.add(gLed);
        });
      }

      // Clean Overhead Section Plaque Facing the Center Aisle
      const plaqueTex = createRoomPlaqueTexture(bay.code, bay.name.split(' ')[0]);
      const plaque = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.58, 2.6),
        new THREE.MeshBasicMaterial({ map: plaqueTex })
      );
      plaque.position.set(-wallSign * 3.85, 5.2, 0);
      bayGroup.add(plaque);

      // Dedicated Warm Gallery Spotlight (desktop only — HemisphereLight lights mobile rooms at 60 FPS!)
      if (!isMobile) {
        const roomLight = new THREE.PointLight('#fff6e8', 20, 14, 1.4);
        roomLight.position.set(0, 4.6, 0);
        bayGroup.add(roomLight);
      }

      // Staggered Bayline Background Loading: front vitrine rooms load immediately (0ms), middle rooms at +900ms, back rooms at +1800ms!
      const delayMs = idx < 2 ? 0 : idx < 4 ? 900 : 1800;
      bay.pieces.forEach((pSpec) => {
        window.setTimeout(() => {
          loadCachedGlb(pSpec.glb)
            .then((root) => {
              const box = new THREE.Box3().setFromObject(root);
              const size = box.getSize(new THREE.Vector3());
              const maxDim = Math.max(size.x, size.z, 0.01);
              const scale = pSpec.targetWidth / maxDim;
              root.scale.setScalar(scale);

              const scaledBox = new THREE.Box3().setFromObject(root);
              const scaledSize = scaledBox.getSize(new THREE.Vector3());
              const center = scaledBox.getCenter(new THREE.Vector3());
              root.position.set(pSpec.offsetX - center.x, 0.178 - scaledBox.min.y, pSpec.offsetZ - center.z);
              root.rotation.y = pSpec.rotY;

              const shadowPlane = new THREE.Mesh(
                new THREE.PlaneGeometry(scaledSize.x * 1.28, scaledSize.z * 1.28),
                softShadowMat
              );
              shadowPlane.rotation.x = -Math.PI / 2;
              shadowPlane.rotation.z = -pSpec.rotY;
              shadowPlane.position.set(pSpec.offsetX, 0.177, pSpec.offsetZ);
              bayGroup.add(shadowPlane);

              const maxAniso = renderer.capabilities.getMaxAnisotropy();
              root.traverse((obj) => {
                if ((obj as THREE.Mesh).isMesh) {
                  const mesh = obj as THREE.Mesh;
                  mesh.castShadow = true;
                  mesh.receiveShadow = true;
                  if (mesh.material && !Array.isArray(mesh.material)) {
                    mesh.material = mesh.material.clone();
                    const mat = mesh.material as THREE.MeshStandardMaterial;
                    if (mat.map) mat.map.anisotropy = maxAniso;
                    if (mat.normalMap) mat.normalMap.anisotropy = maxAniso;
                    if (mat.roughnessMap) mat.roughnessMap.anisotropy = maxAniso;
                    if (mat.color) {
                      bayObjectsRef.current[idx].origColors.set(mesh, mat.color.clone());
                    }
                  }
                }
              });

              bayGroup.add(root);
              setLoadedPieces((c) => c + 1);
            })
            .catch(() => setLoadedPieces((c) => c + 1));
        }, delayMs);
      });
    });

    const onScroll = () => {
      if (inspectBayRef.current !== null) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const norm = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      scrollNormRef.current = norm;
      setScrollProg(norm);
      setActiveStop(Math.round(norm * (STOPS.length - 1)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const domEl = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      if (inspectBayRef.current === null) return;
      orbitRef.current.dragging = true;
      orbitRef.current.lastX = e.clientX;
      orbitRef.current.lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!orbitRef.current.dragging || inspectBayRef.current === null) return;
      const dx = e.clientX - orbitRef.current.lastX;
      const dy = e.clientY - orbitRef.current.lastY;
      orbitRef.current.lastX = e.clientX;
      orbitRef.current.lastY = e.clientY;
      orbitRef.current.theta -= dx * 0.008;
      orbitRef.current.phi = Math.max(0.45, Math.min(1.42, orbitRef.current.phi - dy * 0.006));
    };
    const onPointerUp = () => {
      orbitRef.current.dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      if (inspectBayRef.current === null) return;
      orbitRef.current.radius = Math.max(3.2, Math.min(7.5, orbitRef.current.radius + e.deltaY * 0.003));
    };

    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('wheel', onWheel, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    const curPos = new THREE.Vector3(0, 3.0, 19.5);
    const curLook = new THREE.Vector3(0, 2.3, 4.0);
    const tgtPos = new THREE.Vector3();
    const tgtLook = new THREE.Vector3();

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      // Pause showroom hall rendering completely while isolated product 3D studio is open (100% GPU for product!)
      if (inspectBayRef.current !== null) return;
      const dt = Math.min(0.05, clock.getDelta());

      const s = scrollNormRef.current * (STOPS.length - 1);
      const a = Math.min(STOPS.length - 2, Math.floor(s));
      const k = smoothstep(s - a);
      const pa = STOPS[a];
      const pb = STOPS[a + 1];

      tgtPos.set(
        THREE.MathUtils.lerp(pa.pos[0], pb.pos[0], k),
        THREE.MathUtils.lerp(pa.pos[1], pb.pos[1], k),
        THREE.MathUtils.lerp(pa.pos[2], pb.pos[2], k)
      );
      tgtLook.set(
        THREE.MathUtils.lerp(pa.look[0], pb.look[0], k),
        THREE.MathUtils.lerp(pa.look[1], pb.look[1], k),
        THREE.MathUtils.lerp(pa.look[2], pb.look[2], k)
      );

      const damp = 1 - Math.exp(-6.5 * dt);
      curPos.lerp(tgtPos, damp);
      curLook.lerp(tgtLook, damp);
      camera.position.copy(curPos);
      camera.lookAt(curLook);

      // Automatic Sliding Glass Storefront Doors open smoothly as you walk in!
      const doorOpen = smoothstep((scrollNormRef.current - 0.01) / 0.1);
      leftDoor.position.x = -1.5 - doorOpen * 2.55;
      rightDoor.position.x = 1.5 + doorOpen * 2.55;

      // Smart 60 FPS Room Culling while walking
      bayObjectsRef.current.forEach((bObj, i) => {
        if (!bObj.group) return;
        const dz = Math.abs(ROOM_BAYS[i].zPos - curPos.z);
        bObj.group.visible = dz < 26;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('wheel', onWheel);
      pmrem.dispose();
      renderer.dispose();
      if (domEl.parentNode === host) host.removeChild(domEl);
    };
  }, []);

  const jumpToStop = (stopIdx: number) => {
    setInspectBayIdx(null);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const targetY = (stopIdx / (STOPS.length - 1)) * maxScroll;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const applyBayPaint = (bayIdx: number, channel: MaterialChannel, paintIdx: number) => {
    setActiveChannel(channel);
    setSelectedPaintIdx(paintIdx);
    const list = CHANNEL_SWATCHES[channel];
    const paint = list[paintIdx];
    const obj = bayObjectsRef.current[bayIdx];
    if (!obj || !paint) return;

    const matchesChannel = (mesh: THREE.Mesh): boolean => {
      if (channel === 'all') return true;
      const n = `${mesh.name || ''} ${(mesh.material as THREE.Material)?.name || ''}`.toLowerCase();
      if (channel === 'top') return /tabla|mermer|top|ust|üst|stone|marble/.test(n);
      if (channel === 'wood') return /ayak|leg|ahsap|ahşap|wood|mese|meşe|ceviz|govde|gövde|kulp|frame/.test(n);
      if (channel === 'fabric') return /kumas|kumaş|fabric|doseme|döşeme|minder|oturum|sirt|sırt|cushion|velvet|boucle|koltuk|berjer|sandalye/.test(n);
      return true;
    };

    if (!paint.hex) {
      obj.origColors.forEach((orig, mesh) => {
        if (!matchesChannel(mesh)) return;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (mat && mat.color) mat.color.copy(orig);
      });
      return;
    }

    const col = new THREE.Color(paint.hex);
    let matchedAny = false;
    obj.origColors.forEach((_orig, mesh) => {
      if (!matchesChannel(mesh)) return;
      matchedAny = true;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (mat && mat.color) {
        mat.color.copy(col);
        if (typeof paint.rough === 'number') mat.roughness = paint.rough;
        if (typeof paint.metal === 'number') mat.metalness = paint.metal;
      }
    });
    if (!matchedAny) {
      obj.origColors.forEach((_orig, mesh) => {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (mat && mat.color) {
          mat.color.copy(col);
          if (typeof paint.rough === 'number') mat.roughness = paint.rough;
          if (typeof paint.metal === 'number') mat.metalness = paint.metal;
        }
      });
    }
  };

  const setInspectView = (view: '34' | 'front' | 'side' | 'top') => {
    if (view === '34') { orbitRef.current.theta = 0.85; orbitRef.current.phi = 1.15; orbitRef.current.radius = 5.1; }
    if (view === 'front') { orbitRef.current.theta = 0; orbitRef.current.phi = 1.24; orbitRef.current.radius = 4.9; }
    if (view === 'side') { orbitRef.current.theta = Math.PI / 2; orbitRef.current.phi = 1.22; orbitRef.current.radius = 5.1; }
    if (view === 'top') { orbitRef.current.theta = 0.2; orbitRef.current.phi = 0.48; orbitRef.current.radius = 6.2; }
  };

  const openWA = (text: string) => {
    window.open(`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const currentBay: RoomBayConfig | null =
    inspectBayIdx !== null
      ? ROOM_BAYS[inspectBayIdx]
      : activeStop >= 1 && activeStop <= ROOM_BAYS.length
      ? ROOM_BAYS[activeStop - 1]
      : null;

  return (
    <div className="relative bg-[#dfd9ce] text-white selection:bg-[#E5CFA2] selection:text-black">
      {/* FULL-SCREEN THREE.JS 22M WIDE MOBİLYUM AVM SHOWROOM CANVAS */}
      <div
        ref={canvasHostRef}
        className={`fixed inset-0 z-0 ${inspectBayIdx !== null ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'}`}
      />

      {/* FLOATING TOP BAR */}
      <header className="fixed top-3 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none">
        <div className="max-w-6xl mx-auto pointer-events-auto rounded-full bg-[#11100f]/86 backdrop-blur-xl border border-white/15 px-3 sm:px-5 py-2 flex items-center justify-between gap-2 shadow-2xl">
          <div className="flex items-center gap-2.5">
            <Link href="/vitrin" className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[10.5px] font-bold text-stone-200">
              ← Vitrin
            </Link>
            <span className="font-serif font-bold tracking-[0.22em] text-xs sm:text-sm text-white">AURA LUXE</span>
          </div>

          <nav className="hidden lg:flex items-center gap-1">
            {STOPS.map((st, idx) => {
              const lit = inspectBayIdx !== null ? idx === inspectBayIdx + 1 : activeStop === idx;
              return (
                <button
                  key={st.label}
                  type="button"
                  onClick={() => jumpToStop(idx)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wider transition-all cursor-pointer ${
                    lit ? 'bg-[#E5CFA2] text-black' : 'text-stone-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {st.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMusicOn((m) => !m)}
              className={`px-2.5 py-1.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1.5 border cursor-pointer transition-all ${
                musicOn
                  ? 'bg-[#E5CFA2]/20 border-[#E5CFA2] text-[#E5CFA2]'
                  : 'bg-white/8 border-white/15 text-stone-300 hover:text-white'
              }`}
            >
              {musicOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
              <span className="hidden sm:inline">{musicOn ? AMBIENT_TRACKS[trackIdx].name : 'Müzik'}</span>
            </button>
            {musicOn && (
              <button
                type="button"
                onClick={() => setTrackIdx((i) => (i + 1) % AMBIENT_TRACKS.length)}
                className="px-2 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[10px] font-mono text-stone-200 cursor-pointer"
              >
                <Music size={11} className="inline mr-0.5" />
                {trackIdx + 1}/3
              </button>
            )}
            <button
              type="button"
              onClick={() => openWA('Merhaba Emre Bey, Aura Luxe 6 reyonlu 3D Mobilyum AVM mağaza demosunu inceledim.')}
              className="px-3.5 py-1.5 rounded-full bg-[#E5CFA2] hover:bg-white text-black text-[10.5px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
            >
              <MessageCircle size={13} /> Teklif Al
            </button>
          </div>
        </div>
      </header>

      {/* LOADING PROGRESS */}
      {loadedPieces < totalPieces && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full bg-black/80 backdrop-blur-md border border-[#E5CFA2]/40 text-[11px] font-mono text-[#E5CFA2] flex items-center gap-2">
          <RotateCw size={13} className="animate-spin" />
          6 Reyon Takımları Yerleştiriliyor ({loadedPieces}/{totalPieces} Parça)
        </div>
      )}

      {/* CINEMATIC HUD OVERLAYS — ULTRA-SLIM ON MOBILE SO 85%+ OF SCREEN IS PURE 3D! */}
      <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-end p-3 sm:p-10">
        {/* ENTRANCE OVERLAY — COMPACT BOTTOM BAR ON MOBILE, LUXURY CARD ON DESKTOP */}
        {inspectBayIdx === null && activeStop === 0 && (
          <div className="max-w-lg rounded-2xl sm:rounded-[26px] bg-[#11100f]/82 backdrop-blur-xl border border-white/15 p-3.5 sm:p-6 space-y-2 sm:space-y-3 pointer-events-auto mb-1 shadow-2xl">
            <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5CFA2]/15 border border-[#E5CFA2]/35 text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#E5CFA2]">
              <Sparkles size={12} /> İNEGÖL MOBİLYUM AVM · 3D MAĞAZA GİRİŞİ
            </div>
            <div className="flex items-center justify-between gap-3 sm:block">
              <h1 className="text-base sm:text-4xl font-serif font-light tracking-tight leading-tight text-white">
                Cam Vitrinden <span className="italic text-[#E5CFA2]">İçeri Girin</span>
              </h1>
              <button
                type="button"
                onClick={() => jumpToStop(1)}
                className="sm:hidden px-3.5 py-2 rounded-full bg-[#E5CFA2] text-black text-[10px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer flex-shrink-0"
              >
                İçeri Gir <ArrowDown size={12} />
              </button>
            </div>
            <p className="hidden sm:block text-sm text-stone-300 leading-relaxed">
              Otomatik cam kapılar açılırken orta mermer koridordan yürüyün — sağda ve solda bölmeli <strong>6 tam mobilya reyonu</strong> sizi bekliyor.
            </p>
            <div className="hidden sm:flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => jumpToStop(1)}
                className="px-6 py-3 rounded-full bg-[#E5CFA2] hover:bg-white text-black text-xs font-extrabold uppercase tracking-[0.16em] inline-flex items-center gap-2 cursor-pointer shadow-2xl"
              >
                Cam Kapıdan İçeri Gir <ArrowDown size={15} />
              </button>
              <span className="text-[10.5px] font-mono text-stone-400 uppercase tracking-widest">
                veya aşağı kaydır ↓
              </span>
            </div>
          </div>
        )}

        {/* ROOM BAY OVERLAY (Stops 1..6 — Ultra-Compact on Mobile!) */}
        {inspectBayIdx === null && currentBay && (
          <div className="max-w-7xl mx-auto w-full flex items-end justify-between gap-2 sm:gap-4 pointer-events-auto mb-1">
            <div className="rounded-2xl sm:rounded-[24px] bg-[#11100f]/84 backdrop-blur-xl border border-white/15 p-3 sm:p-6 flex-1 sm:flex-none sm:max-w-md space-y-1.5 sm:space-y-2.5 shadow-2xl">
              <div className="text-[9px] sm:text-[10px] font-mono font-extrabold tracking-[0.18em] truncate" style={{ color: currentBay.accentHex }}>
                {currentBay.series}
              </div>
              <div className="flex items-center justify-between gap-2 sm:block">
                <h2 className="text-sm sm:text-3xl font-serif font-light text-white leading-tight truncate">{currentBay.name}</h2>
                <span className="sm:hidden text-xs font-serif font-bold flex-shrink-0" style={{ color: currentBay.accentHex }}>
                  {currentBay.price}
                </span>
              </div>
              <div className="hidden sm:block text-xs text-stone-300 space-y-0.5">
                <div>{currentBay.dimensions}</div>
                <div className="text-stone-400">{currentBay.material}</div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <span className="hidden sm:inline text-xl font-serif font-bold mr-1" style={{ color: currentBay.accentHex }}>
                  {currentBay.price}
                </span>
                <button
                  type="button"
                  onClick={() => setInspectBayIdx(activeStop - 1)}
                  className="px-3 sm:px-4 py-2 sm:py-2.5 rounded-full text-black text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer shadow-lg"
                  style={{ backgroundColor: currentBay.accentHex }}
                >
                  <Eye size={13} /> 360° İncele
                </button>
                <button
                  type="button"
                  onClick={() => openWA(`Merhaba, Aura Luxe 3D Mağazada "${currentBay.name}" (${currentBay.price}) tam takımını inceledim.`)}
                  className="px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[10px] sm:text-[11px] font-bold cursor-pointer"
                >
                  Teklif Al
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => jumpToStop(Math.max(0, activeStop - 1))}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/75 hover:bg-white/20 border border-white/20 flex items-center justify-center cursor-pointer"
                aria-label="Önceki Reyon"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => jumpToStop(Math.min(STOPS.length - 1, activeStop + 1))}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/75 hover:bg-white/20 border border-white/20 flex items-center justify-center cursor-pointer"
                aria-label="Sonraki Reyon"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* DEDICATED ISOLATED PRODUCT 3D STUDIO SCENE (100% Limoon Home Quality + Zero Hall GPU Load!) */}
        {inspectBayIdx !== null && currentBay && (
          <div className="fixed inset-0 z-50 bg-[#F8F7F4] text-[#111111] overflow-y-auto pointer-events-auto">
            <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-stone-500">
                  İZOLASYONLU 3D STÜDYO SAHNESİ · {currentBay.series}
                </div>
                <div className="text-base sm:text-xl font-serif font-bold text-[#111111] truncate">
                  {currentBay.name} — <span className="text-amber-700">{currentBay.price}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openWA(`Merhaba, Aura Luxe izole 3D Stüdyo sahnesinde "${currentBay.name}" (${currentBay.price}) takımını inceledim. Teklif almak istiyorum.`)}
                  className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle size={14} /> Teklif Al
                </button>
                <button
                  type="button"
                  onClick={() => { setInspectPanelOpen(false); setInspectBayIdx(null); }}
                  className="px-4 py-2 rounded-full bg-[#111111] hover:bg-stone-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <X size={14} /> Mağaza Turuna Dön
                </button>
              </div>
            </div>
            <div className="max-w-7xl mx-auto px-3 sm:px-8 py-5 sm:py-8">
              <Gallery3DStudio
                key={currentBay.id}
                theme={ALL_DEMO_THEMES['aura-luxe']}
                initialSet={currentBay.id.includes('yemek') ? 'prada' : 'bonbon'}
              />
            </div>
          </div>
        )}
      </div>

      {/* VERTICAL PROGRESS RAIL */}
      {inspectBayIdx === null && (
        <div className="fixed right-4 top-1/2 -translate-y-1/2 z-30 hidden sm:flex flex-col items-center gap-2">
          {STOPS.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => jumpToStop(idx)}
              title={s.label}
              className={`w-2.5 rounded-full transition-all cursor-pointer ${
                activeStop === idx ? 'h-8 bg-[#E5CFA2]' : 'h-2.5 bg-black/40 border border-white/50 hover:bg-white'
              }`}
            />
          ))}
          <div className="text-[9px] font-mono text-stone-800 font-bold mt-1">{Math.round(scrollProg * 100)}%</div>
        </div>
      )}

      {/* 700VH SCROLL TRACK */}
      <div className={inspectBayIdx !== null ? 'h-screen overflow-hidden' : 'h-[700vh]'} aria-hidden="true" />
    </div>
  );
}
