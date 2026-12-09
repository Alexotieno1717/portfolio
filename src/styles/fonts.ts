import { IBM_Plex_Sans_Condensed, JetBrains_Mono } from 'next/font/google';

export const dossierSans = IBM_Plex_Sans_Condensed({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dossier',
});

export const dossierMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dossier-mono',
});
