import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Saiful Kabir Chowdhury | Full Stack & Shopify Developer',
    short_name: 'Saiful Kabir',
    description:
      'Portfolio of Saiful Kabir Chowdhury, a Full Stack Developer and Shopify Expert building conversion-focused Shopify stores and modern Next.js web applications for clients worldwide.',
    start_url: '/',
    display: 'standalone',
    background_color: '#08090b',
    theme_color: '#BEF264',
    icons: [
      {
        src: '/images/favicon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
