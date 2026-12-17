import React from 'react';
import { Metadata } from 'next';
import AlissKoltukSite from '@/components/demo/AlissKoltukSite';

export const metadata: Metadata = {
  title: "ALIS'S KOLTUK | Yaşam Alanlarının İmzası · İnegöl Koltuk & Köşe 3D Showroom",
  description:
    "ALIS'S KOLTUK (Ertuğrul Gazi Cad. No:123, İnegöl) — Rio, Paris ve Oscar koltuk & köşe koleksiyonları, 4 katlı İnegöl showroom ve canlı 3D Kumaş Stüdyosu.",
};

export default function AlissKoltukPage() {
  return <AlissKoltukSite />;
}
