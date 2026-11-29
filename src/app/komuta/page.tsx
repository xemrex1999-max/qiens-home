import React from 'react';
import { Metadata } from 'next';
import CommandCenterClient from '@/components/komuta/CommandCenterClient';

export const metadata: Metadata = {
  title: 'EMRE ART STÜDYO | Komuta Merkezi (Yönetici Paneli)',
  description:
    'Tüm mobilya sitelerinin canlı ziyaretçi trafiği, sunucu & SSL sağlığı, Vercel/Cloudflare/Hetzner maliyet hesaplayıcısı ve gelir/gider yönetim merkezi.',
  robots: { index: false, follow: false },
};

export default function KomutaPage() {
  return <CommandCenterClient />;
}
