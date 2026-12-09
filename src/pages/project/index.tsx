import Footer from "@/components/navigation/Footer";
import Header from "@/components/navigation/Header";
import CompleteProject from "@/components/section/project/CompleteProject";
import SmallProjects from "@/components/section/project/SmallProjects";
import { projectPageData } from "@/mock";
import Head from "next/head";
import { IBM_Plex_Sans_Condensed, JetBrains_Mono } from 'next/font/google';

const dossierSans = IBM_Plex_Sans_Condensed({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dossier',
});

const dossierMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dossier-mono',
});

export default function Project() {
  return (
    <main className={`overflow-x-hidden ${dossierSans.variable} ${dossierMono.variable}`}>
      <Head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <meta name="language" content="English" />
        <title>Alex Otieno | Projects</title>
      </Head>
      <Header />
      <CompleteProject data={projectPageData} />
      <SmallProjects data={projectPageData} />
      <Footer />
    </main>
  );
}
