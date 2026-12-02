import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink, CheckCircle2, Lock, Layers, Wrench, Sparkles } from 'lucide-react';
import { projectsData, getProjectBySlug } from '@/data/projects';
import { GithubIcon } from '@/components/SocialIcons/SocialIcons';
import FullPagePreview from '@/components/Portfolio/FullPagePreview';
import Footer from '@/components/Footer/Footer';

const SITE_URL = 'https://saifulkabirchowdhury.vercel.app';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested project case study could not be found.',
    };
  }

  const canonicalUrl = `${SITE_URL}/projects/${project.slug}`;

  return {
    title: project.title,
    description: project.metaDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Saiful Kabir Chowdhury`,
      description: project.metaDescription,
      url: canonicalUrl,
      siteName: 'Saiful Kabir Chowdhury',
      type: 'article',
      locale: 'en_US',
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: project.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Saiful Kabir Chowdhury`,
      description: project.metaDescription,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Projects',
        item: `${SITE_URL}/#portfolio`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
        item: `${SITE_URL}/projects/${project.slug}`,
      },
    ],
  };

  return (
    <main className="relative min-h-screen bg-[#08090b] text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="relative z-10 max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 flex flex-col gap-8">
        {/* Top Navigation / Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center justify-between flex-wrap gap-3">
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#12141a]/90 border border-white/10 hover:border-accent text-xs sm:text-sm font-semibold text-zinc-200 hover:text-accent transition-all"
          >
            <ArrowLeft className="w-4 h-4 text-accent" />
            <span>Back to projects</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-mono text-[#8c9aa7]">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/#portfolio" className="hover:text-white transition-colors">
              Projects
            </Link>
            <span>/</span>
            <span className="text-accent truncate max-w-[200px] sm:max-w-xs">{project.title}</span>
          </div>
        </nav>

        {/* Hero / Header Card */}
        <article className="p-6 sm:p-10 rounded-3xl bg-[#12141a]/90 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col gap-8">
          <header className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-zinc-950 border border-accent/40 text-[11px] font-mono font-semibold uppercase tracking-wider text-accent">
                {project.category}
              </span>
              {project.isPasswordProtected && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-950 border border-white/10 text-[11px] font-mono text-zinc-300">
                  <Lock className="w-3 h-3 text-accent" />
                  <span>Store is password-protected — screenshots shown</span>
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {project.title}
            </h1>

            <p className="text-[#8c9aa7] text-sm sm:text-base leading-relaxed">
              {project.overview}
            </p>

            {/* Password-Protected Shopify Store Note */}
            {project.isPasswordProtected && (
              <div className="p-4 rounded-2xl bg-zinc-950/90 border border-accent/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
                  <Lock className="w-4 h-4 text-accent shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    <strong className="text-white">Store is password-protected — screenshots shown.</strong>
                    {project.storePassword && (
                      <>
                        {' '}
                        You can also preview the live storefront using store password{' '}
                        <code className="px-1.5 py-0.5 rounded bg-zinc-900 border border-white/10 text-accent font-mono font-bold">
                          {project.storePassword}
                        </code>
                        .
                      </>
                    )}
                  </span>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center gap-3 flex-wrap pt-2">
              {project.liveUrl && project.liveUrl !== '#' && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-accent text-[#08090b] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md hover:scale-[1.02] transition-all"
                >
                  <span>{project.isPasswordProtected ? 'Preview Storefront' : 'Live Demo'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-zinc-900 border border-white/10 hover:border-accent text-white text-xs sm:text-sm font-semibold hover:text-accent transition-all"
                >
                  <GithubIcon className="w-4 h-4 text-accent" />
                  <span>View Source on GitHub</span>
                </a>
              )}
            </div>
          </header>

          {/* Primary Showcase Screenshot (Hover-to-Scroll Full Page Preview) */}
          <section aria-label="Project Screenshots" className="flex flex-col gap-4">
            {project.screenshots.map((shot, idx) => (
              <FullPagePreview
                key={idx}
                src={shot.src}
                alt={shot.alt}
                caption={shot.caption}
                width={shot.width}
                height={shot.height}
                isFullPage={shot.isFullPage}
              />
            ))}
          </section>

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <section className="p-5 sm:p-6 rounded-2xl bg-zinc-950/70 border border-white/10 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-accent text-xs font-mono uppercase tracking-wider font-semibold">
                <Layers className="w-4 h-4" />
                <span>Challenge</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white">The Problem</h2>
              <p className="text-[#8c9aa7] text-xs sm:text-sm leading-relaxed">
                {project.problem}
              </p>
            </section>

            <section className="p-5 sm:p-6 rounded-2xl bg-zinc-950/70 border border-white/10 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-accent text-xs font-mono uppercase tracking-wider font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>Implementation</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-white">My Solution &amp; Role</h2>
              <p className="text-[#8c9aa7] text-xs sm:text-sm leading-relaxed">
                {project.solution}
              </p>
              <div className="pt-2 border-t border-white/5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                  Role
                </p>
                <p className="text-xs sm:text-sm font-medium text-zinc-200">{project.role}</p>
              </div>
            </section>
          </div>

          {/* Key Features */}
          <section className="flex flex-col gap-4">
            <h2 className="text-xl sm:text-2xl font-bold text-white">Key Features</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.keyFeatures.map((feature, idx) => (
                <li
                  key={idx}
                  className="p-3.5 rounded-xl bg-zinc-950/70 border border-white/10 flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Tech Stack */}
          <section className="flex flex-col gap-3 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-accent" />
              <h2 className="text-lg sm:text-xl font-bold text-white">Tech Stack</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-zinc-950 border border-white/10 text-xs font-mono text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* CTA Footer inside Case Study */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                Interested in a similar project?
              </h2>
              <p className="text-xs sm:text-sm text-[#8c9aa7]">
                Available remotely for custom Shopify stores and Next.js full-stack web apps.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-accent text-[#08090b] text-xs font-bold uppercase tracking-wider hover:scale-[1.02] transition-all shrink-0"
            >
              <span>Start a Conversation</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </article>

        <Footer />
      </div>
    </main>
  );
}
