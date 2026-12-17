import React from 'react';
import { Metadata } from 'next';
import { ALL_DEMO_THEMES, ALL_DEMO_THEME_LIST } from '@/data/demoThemes';
import DemoStorefront from '@/components/demo/DemoStorefront';

const DEDICATED_DEMO_SLUGS = new Set(['aliss-koltuk', 'modaline', 'aura-luxe']);

export function generateStaticParams() {
  return ALL_DEMO_THEME_LIST.filter((t) => !DEDICATED_DEMO_SLUGS.has(t.slug)).map((t) => ({ theme: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ theme: string }>;
}): Promise<Metadata> {
  const { theme: slug } = await params;
  const config = ALL_DEMO_THEMES[slug] || ALL_DEMO_THEMES['aura-luxe'];
  return {
    title: `${config.brandName} | ${config.tagline}`,
    description: config.heroSubtitle,
  };
}

export default async function DemoThemePage({
  params,
}: {
  params: Promise<{ theme: string }>;
}) {
  const { theme: slug } = await params;
  const config = ALL_DEMO_THEMES[slug] || ALL_DEMO_THEMES['aura-luxe'];
  return <DemoStorefront theme={config} />;
}
