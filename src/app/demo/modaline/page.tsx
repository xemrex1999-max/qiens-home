import React from 'react';
import { Metadata } from 'next';
import ModalineNoolamSite from '@/components/demo/ModalineNoolamSite';

export const metadata: Metadata = {
  title: 'MODALINE Atelier | Editoryal Lookbook & 3D Mobilya Showroom',
  description:
    'Kemerli Lookbook galerisi, interaktif Odayı Kur kombinleyici, eğimli koleksiyon kart destesi, raylı vitrin ve 360° Beyaz Galeri 3D Stüdyosu.',
};

export default function ModalinePage() {
  return <ModalineNoolamSite />;
}
