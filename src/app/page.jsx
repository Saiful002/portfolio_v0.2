import Background3DLazy from '@/components/Background3D/Background3DLazy';
import Sidebar from '@/components/Sidebar/Sidebar';
import Header from '@/components/Header/Header';
import About from '@/components/About/About';
import Skills from '@/components/Skills/Skills';
import Services from '@/components/Services/Services';
import Portfolio from '@/components/Portfolio/Portfolio';
import Experience from '@/components/Experience/Experience';
import Education from '@/components/Education/Education';
import Contact from '@/components/Contact/Contact';
import Footer from '@/components/Footer/Footer';
import ScrollProgressButton from '@/components/ScrollProgress/ScrollProgressButton';
import FloatingSideNav from '@/components/FloatingSideNav/FloatingSideNav';
import { personalDetails, socialLinks } from '@/data/portfolioData';

const SITE_URL = 'https://saifulkabirchowdhury.vercel.app';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: personalDetails.name,
      url: SITE_URL,
      image: `${SITE_URL}/images/dp.jpg`,
      jobTitle: 'Full Stack & Shopify Developer',
      description:
        'Full Stack Developer and Shopify Expert building fast, conversion-focused Shopify stores, custom Liquid themes, and modern Next.js web applications for clients worldwide.',
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Green University of Bangladesh',
      },
      knowsAbout: [
        'Next.js',
        'React',
        'TypeScript',
        'Node.js',
        'MongoDB',
        'Firebase',
        'Shopify',
        'Shopify Liquid',
        'WordPress',
      ],
      sameAs: socialLinks.map((link) => link.url),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Saiful Kabir Chowdhury',
      alternateName: ['Saiful Kabir', 'SKC Portfolio'],
      url: `${SITE_URL}/`,
      author: {
        '@id': `${SITE_URL}/#person`,
      },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: 'Saiful Kabir Chowdhury | Full Stack & Shopify Developer',
      mainEntity: {
        '@id': `${SITE_URL}/#person`,
      },
    },
  ],
};

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#08090b] text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Background3DLazy />
      <ScrollProgressButton />
      <FloatingSideNav />
      <div className="relative z-10 max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
        {/* Mobile Top Header (only on mobile devices) */}
        <div className="block lg:hidden mb-4">
          <Header />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Column: STICKY POSITIONING ON DESKTOP */}
          <div className="lg:col-span-4 lg:sticky lg:top-8 self-start z-30">
            <Sidebar />
          </div>

          {/* Right Column: SCROLLABLE SECTIONS */}
          <div className="lg:col-span-8 flex flex-col gap-8 sm:gap-10">
            {/* Desktop Header */}
            <div className="hidden lg:block">
              <Header />
            </div>
            <About />
            <Skills />
            <Services />
            <Portfolio />
            <Experience />
            <Education />
            <Contact />
            <Footer />
          </div>
        </div>
      </div>
    </main>
  );
}
