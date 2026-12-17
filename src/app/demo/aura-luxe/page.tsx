import React from 'react';
import { Metadata } from 'next';
import AuraLuxeCinemaSite from '@/components/demo/AuraLuxeCinemaSite';

export const metadata: Metadata = {
  title: 'AURA LUXE | 3D Sinema Showroom & Katman Patlatma Galerisi',
  description:
    'Dinamik atmosfer ışıklı karanlık stüdyo sahnesi, 4 bölmeli spot ışıklı mobilya showroom dizilimi, 4 katmanlı patlatma görünümü ve 360° 3D Stüdyo.',
};

export default function AuraLuxePage() {
  return <AuraLuxeCinemaSite />;
}
