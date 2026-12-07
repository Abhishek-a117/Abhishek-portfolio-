import { ArrowDownRight, Download, Mail, Upload, User } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { ManagerSectionTarget } from './CategoryLinkManagerModal';
import { usePortfolioLinks } from '../context/PortfolioLinksContext';
import { isPlaceholderValue, PERSONAL_PROFILE } from '../data/portfolioData';
import SmartImage from './SmartImage';

interface HeroProps {
  onOpenEditingGuide?: () => void;
  onOpenLinkManager: (target: ManagerSectionTarget) => void;
}

export default function Hero({ onOpenLinkManager }: HeroProps) {
  const { heroPortraitUrl, contact, uploadedResume, uploadProjectPreview } = usePortfolioLinks();
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: nx * 18, y: ny * 14 });
  };

  const hasResumeUrl = !isPlaceholderValue(contact.resumeDownloadUrl);
  const hasResume = Boolean(uploadedResume) || hasResumeUrl;

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b studio-hairline bg-[#0B0C0F] studio-grid-bg"
    >
      {/* Subtle studio radial ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[540px] w-[540px] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(37,99,235,0.45) 0%, rgba(168,176,188,0.08) 55%, transparent 75%)',
          transform: reducedMotion
            ? undefined
            : `translate3d(${pointerOffset.x * -0.6}px, ${pointerOffset.y * -0.6}px, 0)`,
        }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:py-20">
        {/* Left Column: Editorial Hierarchy */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-sm font-medium tracking-wide text-[#A8B0BC]">
            Digital Marketing · Creative Design · AI &amp; Automation
          </p>

          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F5F3EE] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            {PERSONAL_PROFILE.heroHeading}
          </h1>

          <p className="mt-4 text-lg font-medium tracking-tight text-[#D4D8E0] sm:text-xl">
            {PERSONAL_PROFILE.professionalHeadline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A8B0BC] sm:text-[17px]">
            {PERSONAL_PROFILE.heroIntroduction}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#3B82F6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#about"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border studio-hairline bg-[#13151B] px-5 py-2.5 text-sm font-medium text-[#F5F3EE] transition-colors duration-200 hover:border-[#A8B0BC]/45 hover:bg-[#1A1D25] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <User className="h-4 w-4 text-[#A8B0BC]" />
              About Me
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border studio-hairline bg-[#13151B] px-5 py-2.5 text-sm font-medium text-[#F5F3EE] transition-colors duration-200 hover:border-[#A8B0BC]/45 hover:bg-[#1A1D25] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <Mail className="h-4 w-4 text-[#A8B0BC]" />
              Contact Me
            </a>

            {hasResume ? (
              <a
                href={uploadedResume ? uploadedResume.url : contact.resumeDownloadUrl}
                download={uploadedResume ? uploadedResume.name : undefined}
                target={uploadedResume ? undefined : '_blank'}
                rel={uploadedResume ? undefined : 'noopener noreferrer'}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-[#D4D8E0] underline decoration-[#A8B0BC]/40 underline-offset-4 transition-colors hover:text-[#F5F3EE] hover:decoration-[#3B82F6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                <Download className="h-4 w-4 text-[#3B82F6]" />
                Download Resume
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenLinkManager('contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-[#D4D8E0] underline decoration-[#A8B0BC]/40 underline-offset-4 transition-colors hover:text-[#F5F3EE] hover:decoration-[#3B82F6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                <Upload className="h-4 w-4 text-[#3B82F6]" />
                Upload Resume
              </button>
            )}
          </div>

          {/* Editorial Credentials Strip (Unboxed metadata, zero pills) */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t studio-hairline pt-6 sm:grid-cols-3">
            <div>
              <p className="text-xs text-[#A8B0BC]">Education</p>
              <p className="mt-1 text-sm font-medium text-[#F5F3EE]">BBA · CCS University, Meerut</p>
            </div>
            <div>
              <p className="text-xs text-[#A8B0BC]">Programme</p>
              <p className="mt-1 text-sm font-medium text-[#F5F3EE]">DigiPivot India (Google · Accenture)</p>
            </div>
            <div>
              <p className="text-xs text-[#A8B0BC]">Focus Areas</p>
              <p className="mt-1 text-sm font-medium text-[#F5F3EE]">Marketing · Design · AI Automation</p>
            </div>
          </div>
        </div>

        {/* Right Column: Layered 3D Studio Portrait Composition */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div
            className="perspective-1200 relative w-full max-w-md lg:h-full lg:max-w-none"
            style={{
              transform: reducedMotion
                ? undefined
                : `perspective(1200px) rotateY(${pointerOffset.x * 0.25}deg) rotateX(${pointerOffset.y * -0.25}deg)`,
              transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Back 3D Obsidian Geometric Layer */}
            <div
              aria-hidden="true"
              className="animate-float-slow absolute -right-4 -top-4 hidden h-full w-full rounded-2xl border studio-hairline bg-[#13151B]/70 sm:block"
              style={{ transform: 'translateZ(-40px)' }}
            />

            {/* Main Black-Suit Portrait Frame */}
            <div className="relative h-[430px] w-full overflow-hidden rounded-2xl border studio-hairline bg-[#13151B] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] sm:h-[480px] lg:h-full lg:min-h-[480px]">
              <SmartImage
                src={heroPortraitUrl}
                alt="Abhishek Yadav black-suit professional portrait"
                title="Black-Suit Professional Portrait"
                subtitle="Stored in Abhishek photographs portfolio"
                folderLabel={PERSONAL_PROFILE.photographsFolderName}
                variant="portrait"
                priority
                allowLocalPreview
                onUploadPhoto={(file) => void uploadProjectPreview('photo-hero-black-suit', file)}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-top"
              />
            </div>

            {/* Layered 3D Floating Architectural Skill Callout (Clean typographic plate, not a pill cloud) */}
            <div
              className="pointer-events-none absolute -bottom-4 left-4 right-4 hidden rounded-xl border studio-hairline bg-[#0B0C0F]/92 px-4 py-3 backdrop-blur-md sm:flex sm:items-center sm:justify-between"
              style={{ transform: 'translateZ(30px)' }}
            >
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#A8B0BC]">Core Disciplines</p>
                <p className="mt-0.5 text-xs font-medium text-[#F5F3EE]">
                  Social Media · Thumbnails · Gemini &amp; Make.com
                </p>
              </div>
              <span className="font-mono text-xs text-[#3B82F6]">Portfolio</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
