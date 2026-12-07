import { ArrowUpRight, ExternalLink, FolderOpen, Globe, Layers, Plus, Share2 } from 'lucide-react';
import { useState } from 'react';
import { ManagerSectionTarget } from './CategoryLinkManagerModal';
import { usePortfolioLinks } from '../context/PortfolioLinksContext';
import { isPlaceholderValue, PERSONAL_PROFILE, WorkOrigin } from '../data/portfolioData';
import { LightboxProjectPayload } from './ProjectLightboxModal';
import SmartImage from './SmartImage';
import Tilt3DCard from './Tilt3DCard';

interface PortfolioHubProps {
  onSelectProject: (project: LightboxProjectPayload) => void;
  onOpenEditingGuide?: () => void;
  onOpenLinkManager: (target: ManagerSectionTarget) => void;
}

type ShowcaseSection = 'graphic' | 'infographics' | 'social' | 'web-canva';

export default function PortfolioHub({ onSelectProject, onOpenLinkManager }: PortfolioHubProps) {
  const {
    state,
    graphicDesigns,
    infographics,
    socialMediaCaseStudy,
    websiteProjects,
    canvaProjects,
  } = usePortfolioLinks();

  const [activeSection, setActiveSection] = useState<ShowcaseSection>('graphic');
  const [originFilter, setOriginFilter] = useState<'All' | WorkOrigin>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const filteredGraphics = graphicDesigns.filter((item) => {
    const matchesOrigin = originFilter === 'All' || item.origin === originFilter;
    const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
    return matchesOrigin && matchesCat;
  });

  const hasGraphicFolder = !isPlaceholderValue(state.folderLinks.graphicDesignsForPortfolio);
  const hasInfoFolder = !isPlaceholderValue(state.folderLinks.infographicsForPortfolio);
  const hasSocialFolder = !isPlaceholderValue(socialMediaCaseStudy.relevantLinks.googleDrive);
  const hasSocialCanva = !isPlaceholderValue(socialMediaCaseStudy.relevantLinks.canva);
  const hasWebFolder = !isPlaceholderValue(state.folderLinks.websiteAndCanvaLinks);

  const visiblePerfScreenshots = socialMediaCaseStudy.performanceScreenshots.filter(
    (shot) => !isPlaceholderValue(shot.imageUrl)
  );

  return (
    <section id="projects" className="border-b studio-hairline bg-[#0F1116] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading + Drive Structure Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b studio-hairline pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-[#3B82F6]">
              04. PORTFOLIO ARCHIVE · PROJECT FOLDERS
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F3EE] sm:text-4xl">
              Selected creative work, infographics, social campaigns, and websites.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A8B0BC]">
              Organised directly around my portfolio folders—making every project easy to inspect, filter, and manage.
            </p>
          </div>
        </div>

        {/* Folder Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio folder categories"
          className="mt-8 flex flex-wrap gap-2 rounded-xl border studio-hairline bg-[#13151B] p-1.5"
        >
          {[
            { id: 'graphic', label: 'Graphic Designs' },
            { id: 'infographics', label: 'Infographics' },
            { id: 'social', label: 'Social Media Management' },
            { id: 'web-canva', label: 'Websites & Canva' },
          ].map((tab) => {
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSection(tab.id as ShowcaseSection)}
                className={`min-h-[42px] flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#A8B0BC] hover:bg-[#1A1D25] hover:text-[#F5F3EE]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ================================================================ */}
        {/* SECTION D: GRAPHIC DESIGNS FOR PORTFOLIO                         */}
        {/* ================================================================ */}
        {activeSection === 'graphic' && (
          <div className="mt-10">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#F5F3EE]">
                  Graphic Designs for Portfolio
                </h3>
                <p className="mt-1 text-sm text-[#A8B0BC]">
                  Folder: <span className="font-mono text-[#D4D8E0]">Graphic designs for portfolio</span> · Client projects &amp; independent concepts clearly separated.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {hasGraphicFolder ? (
                  <a
                    href={state.folderLinks.graphicDesignsForPortfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border studio-hairline bg-[#13151B] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60 whitespace-nowrap shrink-0"
                  >
                    <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                    View Project Files
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenLinkManager('graphicDesignsForPortfolio')}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border studio-hairline bg-[#13151B] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60 whitespace-nowrap shrink-0"
                  >
                    <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                    Open Folder
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onOpenLinkManager('graphicDesignsForPortfolio')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#3B82F6]/40 bg-[#2563EB]/10 px-3.5 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:bg-[#2563EB]/20 whitespace-nowrap shrink-0"
                >
                  <Plus className="h-3.5 w-3.5 text-[#3B82F6]" />
                  Manage Folder
                </button>

                {/* Work Origin Filter */}
                <div className="flex flex-wrap items-center gap-1.5 rounded-lg border studio-hairline bg-[#13151B] p-1">
                  {(['All', 'Project / Client Work', 'Independent Concept'] as const).map((origin) => (
                    <button
                      key={origin}
                      type="button"
                      onClick={() => setOriginFilter(origin)}
                      className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        originFilter === origin
                          ? 'bg-[#F5F3EE] text-[#0B0C0F]'
                          : 'text-[#A8B0BC] hover:text-[#F5F3EE]'
                      }`}
                    >
                      {origin}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Category Sub-Filters */}
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                'All',
                'Promotional Graphics',
                'Social Media Creatives',
                'Branding Concepts',
                'Other Original Designs',
              ].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`min-h-[36px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    categoryFilter === cat
                      ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-[#F5F3EE]'
                      : 'studio-hairline bg-[#13151B] text-[#A8B0BC] hover:text-[#F5F3EE]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filteredGraphics.length === 0 ? (
              <div className="mt-8 rounded-2xl border studio-hairline bg-[#13151B] p-10 text-center">
                <p className="text-sm text-[#A8B0BC]">No graphic designs match that filter combination.</p>
                <button
                  type="button"
                  onClick={() => {
                    setOriginFilter('All');
                    setCategoryFilter('All');
                  }}
                  className="mt-3 text-xs font-medium text-[#3B82F6] hover:underline"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredGraphics.map((item) => {
                  const hasFile = !isPlaceholderValue(item.links.googleDrive);
                  const hasCanva = !isPlaceholderValue(item.links.canva);
                  const cleanLinks =
                    hasFile || hasCanva
                      ? {
                          googleDrive: hasFile ? item.links.googleDrive : undefined,
                          canva: hasCanva ? item.links.canva : undefined,
                        }
                      : undefined;

                  return (
                    <Tilt3DCard key={item.id} maxTilt={5}>
                      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border studio-hairline bg-[#13151B] transition-colors hover:border-[#3B82F6]/45">
                        <button
                          type="button"
                          onClick={() =>
                            onSelectProject({
                              title: item.title,
                              category: item.category,
                              origin: item.origin,
                              status: item.status,
                              driveFolder: item.driveFolder,
                              description: item.description,
                              objective: item.objective,
                              contribution: item.contribution,
                              toolsUsed: item.toolsUsed,
                              images: [item.imageUrl],
                              variant: 'graphic',
                              accentColor: item.accentColor,
                              links: cleanLinks,
                            })
                          }
                          className="relative aspect-[4/3] w-full overflow-hidden border-b studio-hairline text-left focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
                        >
                          <SmartImage
                            src={item.imageUrl}
                            alt={`${item.title} artwork preview`}
                            title={item.brandOrSubject}
                            subtitle={item.category}
                            folderLabel={item.origin}
                            variant="graphic"
                            accentColor={item.accentColor}
                            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </button>

                        <div className="flex flex-1 flex-col p-5">
                          <p className="text-xs text-[#A8B0BC]">
                            <span>{item.origin}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{item.category}</span>
                          </p>

                          <h4 className="mt-2 font-display text-lg font-semibold text-[#F5F3EE]">{item.title}</h4>
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A8B0BC]">{item.description}</p>

                          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t studio-hairline pt-4">
                            {hasFile ? (
                              <a
                                href={item.links.googleDrive}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border studio-hairline bg-[#0B0C0F] px-3 py-1.5 text-xs font-medium text-[#D4D8E0] transition-colors hover:border-[#3B82F6]/60 hover:text-white whitespace-nowrap shrink-0"
                              >
                                <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                                View Designs
                              </a>
                            ) : (
                              <span className="text-xs text-[#A8B0BC]">{item.brandOrSubject}</span>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                onSelectProject({
                                  title: item.title,
                                  category: item.category,
                                  origin: item.origin,
                                  status: item.status,
                                  driveFolder: item.driveFolder,
                                  description: item.description,
                                  objective: item.objective,
                                  contribution: item.contribution,
                                  toolsUsed: item.toolsUsed,
                                  images: [item.imageUrl],
                                  variant: 'graphic',
                                  accentColor: item.accentColor,
                                  links: cleanLinks,
                                })
                              }
                              className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#3B82F6] hover:text-[#60A5FA] whitespace-nowrap shrink-0"
                            >
                              View Project
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </article>
                    </Tilt3DCard>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* SECTION E: INFOGRAPHICS FOR PORTFOLIO                            */}
        {/* ================================================================ */}
        {activeSection === 'infographics' && (
          <div className="mt-10">
            <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border studio-hairline bg-[#13151B] p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="font-display text-2xl font-semibold text-[#F5F3EE]">
                  Infographics &amp; Visual Storytelling
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A8B0BC]">
                  Folder: <span className="font-mono text-[#D4D8E0]">Infographics for portfolio</span> · Educational explainers, digital marketing breakdowns, swipeable carousels, and structured data visualisation. Every project supports multiple images inside the preview lightbox.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {hasInfoFolder ? (
                    <a
                      href={state.folderLinks.infographicsForPortfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border studio-hairline bg-[#0B0C0F] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60"
                    >
                      <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                      View Project Files
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenLinkManager('infographicsForPortfolio')}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border studio-hairline bg-[#0B0C0F] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60"
                    >
                      <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                      Open Folder
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenLinkManager('infographicsForPortfolio')}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#3B82F6]/40 bg-[#2563EB]/10 px-3.5 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:bg-[#2563EB]/20 whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#3B82F6]" />
                    Manage Folder
                  </button>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border studio-hairline lg:col-span-5">
                <img
                  src={PERSONAL_PROFILE.studioAssets.infographicStudioSpread}
                  alt="Editorial infographic layout presentation"
                  referrerPolicy="no-referrer"
                  className="h-44 w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {infographics.map((info) => {
                const hasFile = !isPlaceholderValue(info.links.googleDrive);
                const hasCanva = !isPlaceholderValue(info.links.canva);
                const cleanLinks =
                  hasFile || hasCanva
                    ? {
                        googleDrive: hasFile ? info.links.googleDrive : undefined,
                        canva: hasCanva ? info.links.canva : undefined,
                      }
                    : undefined;

                return (
                  <Tilt3DCard key={info.id} maxTilt={4}>
                    <article className="flex h-full flex-col overflow-hidden rounded-2xl border studio-hairline bg-[#13151B]">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectProject({
                            title: info.title,
                            category: info.category,
                            origin: info.origin,
                            status: info.status,
                            driveFolder: info.driveFolder,
                            description: info.description,
                            objective: info.objective,
                            contribution: info.contribution,
                            toolsUsed: info.toolsUsed,
                            images: info.images,
                            variant: 'infographic',
                            links: cleanLinks,
                          })
                        }
                        className="aspect-[16/10] w-full overflow-hidden border-b studio-hairline text-left"
                      >
                        <SmartImage
                          src={info.images[0]}
                          alt={`${info.title} infographic preview`}
                          title={info.title}
                          subtitle={`${info.images.length} visual slide${info.images.length > 1 ? 's' : ''} supported`}
                          folderLabel={info.driveFolder}
                          variant="infographic"
                          className="h-full w-full"
                        />
                      </button>

                      <div className="flex flex-1 flex-col p-6">
                        <p className="text-xs text-[#A8B0BC]">
                          <span>{info.category}</span>
                          <span aria-hidden="true"> · </span>
                          <span>
                            {info.images.length} Slide{info.images.length > 1 ? 's' : ''}
                          </span>
                        </p>
                        <h4 className="mt-2 font-display text-xl font-semibold text-[#F5F3EE]">{info.title}</h4>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A8B0BC]">{info.description}</p>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t studio-hairline pt-4">
                          {hasFile ? (
                            <a
                              href={info.links.googleDrive}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border studio-hairline bg-[#0B0C0F] px-3.5 py-2 text-xs font-medium text-[#D4D8E0] transition-colors hover:border-[#3B82F6]/60 hover:text-white whitespace-nowrap shrink-0"
                            >
                              <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                              View Project Files
                            </a>
                          ) : (
                            <span className="text-xs text-[#A8B0BC]">{info.toolsUsed.join(' · ')}</span>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              onSelectProject({
                                title: info.title,
                                category: info.category,
                                origin: info.origin,
                                status: info.status,
                                driveFolder: info.driveFolder,
                                description: info.description,
                                objective: info.objective,
                                contribution: info.contribution,
                                toolsUsed: info.toolsUsed,
                                images: info.images,
                                variant: 'infographic',
                                links: cleanLinks,
                              })
                            }
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#3B82F6] whitespace-nowrap shrink-0"
                          >
                            <Layers className="h-3.5 w-3.5" />
                            View Project
                          </button>
                        </div>
                      </div>
                    </article>
                  </Tilt3DCard>
                );
              })}
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* SECTION F: SOCIAL MEDIA MANAGEMENT                               */}
        {/* ================================================================ */}
        {activeSection === 'social' && (
          <div className="mt-10 space-y-8">
            <div className="rounded-2xl border studio-hairline bg-[#13151B] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b studio-hairline pb-6 sm:flex-row sm:items-start">
                <div>
                  <p className="text-xs text-[#A8B0BC]">
                    <span>Folder: {socialMediaCaseStudy.driveFolder}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="text-[#3B82F6]">{socialMediaCaseStudy.status}</span>
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5F3EE] sm:text-3xl">
                    {socialMediaCaseStudy.clientName}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {hasSocialFolder ? (
                    <a
                      href={socialMediaCaseStudy.relevantLinks.googleDrive}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border studio-hairline bg-[#0B0C0F] px-4 py-2 text-xs font-medium text-[#F5F3EE] hover:border-[#3B82F6]/60"
                    >
                      <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                      View Project Files
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenLinkManager('socialMediaManagement')}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border studio-hairline bg-[#0B0C0F] px-4 py-2 text-xs font-medium text-[#F5F3EE] hover:border-[#3B82F6]/60"
                    >
                      <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                      Open Folder
                    </button>
                  )}

                  {hasSocialCanva && (
                    <a
                      href={socialMediaCaseStudy.relevantLinks.canva}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#3B82F6]"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      Open Canva Design
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenLinkManager('socialMediaManagement')}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#3B82F6]/40 bg-[#2563EB]/10 px-3.5 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:bg-[#2563EB]/20 whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#3B82F6]" />
                    Manage Folder
                  </button>
                </div>
              </div>

              {/* 1. Overview, 2. Objectives, 3. Contribution, 4. Tools */}
              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-6">
                  <div>
                    <h4 className="text-xs font-medium uppercase tracking-wider text-[#A8B0BC]">
                      1. Project Overview
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#D4D8E0]">
                      {socialMediaCaseStudy.overview}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-medium uppercase tracking-wider text-[#A8B0BC]">
                      2. Objectives
                    </h4>
                    <ul className="mt-2 space-y-2 text-sm text-[#D4D8E0]">
                      {socialMediaCaseStudy.objectives.map((obj) => (
                        <li key={obj} className="leading-relaxed">
                          — {obj}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-6 lg:col-span-6">
                  <div>
                    <h4 className="text-xs font-medium uppercase tracking-wider text-[#A8B0BC]">
                      3. My Contribution
                    </h4>
                    <ul className="mt-2 space-y-2 text-sm text-[#D4D8E0]">
                      {socialMediaCaseStudy.myContribution.map((item) => (
                        <li key={item} className="leading-relaxed">
                          — {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-medium uppercase tracking-wider text-[#A8B0BC]">
                      4. Tools Used
                    </h4>
                    <p className="mt-2 text-sm font-medium text-[#F5F3EE]">
                      {socialMediaCaseStudy.toolsUsed.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* 5. Creative Examples */}
              <div className="mt-8 border-t studio-hairline pt-7">
                <h4 className="text-xs font-medium uppercase tracking-wider text-[#A8B0BC]">
                  5. Creative Examples (Posts, Reels &amp; Content Planning)
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
                  {socialMediaCaseStudy.creativeExamples.map((ex) => {
                    const hasFile = !isPlaceholderValue(ex.link);
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() =>
                          onSelectProject({
                            title: ex.title,
                            category: `${socialMediaCaseStudy.clientName} · ${ex.format}`,
                            driveFolder: socialMediaCaseStudy.driveFolder,
                            description: ex.description,
                            toolsUsed: socialMediaCaseStudy.toolsUsed,
                            images: [ex.imageUrl],
                            variant: 'social',
                            links: hasFile ? { googleDrive: ex.link } : undefined,
                          })
                        }
                        className="flex flex-col overflow-hidden rounded-xl border studio-hairline bg-[#0B0C0F] text-left transition-colors hover:border-[#3B82F6]/50"
                      >
                        <div className="aspect-[4/3] w-full border-b studio-hairline">
                          <SmartImage
                            src={ex.imageUrl}
                            alt={ex.title}
                            title={ex.title}
                            subtitle={ex.format}
                            folderLabel={socialMediaCaseStudy.driveFolder}
                            variant="social"
                            className="h-full w-full"
                          />
                        </div>
                        <div className="p-4">
                          <p className="text-xs text-[#3B82F6]">{ex.format}</p>
                          <p className="mt-1 font-display text-base font-semibold text-[#F5F3EE]">{ex.title}</p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#A8B0BC]">{ex.description}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6. Available Results & Insights */}
              <div className="mt-8 border-t studio-hairline pt-7">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <h4 className="text-xs font-medium uppercase tracking-wider text-[#A8B0BC]">
                      6. Available Results &amp; Insights
                    </h4>
                    <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-[#A8B0BC]">
                      {socialMediaCaseStudy.availableResultsNote}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLinkManager('socialMediaManagement')}
                    className="inline-flex min-h-[36px] w-fit items-center gap-1.5 rounded-lg border studio-hairline bg-[#0B0C0F] px-3 py-1.5 text-xs font-medium text-[#D4D8E0] hover:border-[#3B82F6]/60 hover:text-white whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5 text-[#3B82F6]" />
                    Upload Insights
                  </button>
                </div>

                {visiblePerfScreenshots.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {visiblePerfScreenshots.map((shot) => (
                      <div
                        key={shot.id}
                        className="overflow-hidden rounded-xl border studio-hairline bg-[#0B0C0F]"
                      >
                        <div className="aspect-[16/9] w-full border-b studio-hairline">
                          <SmartImage
                            src={shot.imageUrl}
                            alt={shot.caption}
                            title={shot.caption}
                            folderLabel={socialMediaCaseStudy.driveFolder}
                            variant="social"
                            className="h-full w-full"
                          />
                        </div>
                        <p className="px-4 py-3 text-xs text-[#A8B0BC]">{shot.caption}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* SECTION G: WEBSITE DEVELOPMENT & CANVA                           */}
        {/* ================================================================ */}
        {activeSection === 'web-canva' && (
          <div className="mt-10 space-y-12">
            {/* Subsection 1: Website Development Projects */}
            <div>
              <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border studio-hairline bg-[#13151B] p-6 sm:p-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h3 className="font-display text-2xl font-semibold text-[#F5F3EE]">
                    Website Development Projects
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A8B0BC]">
                    Folder: <span className="font-mono text-[#D4D8E0]">Website and Canva links</span> · Responsive websites and practical web applications built for institutes, creative brands, and school operations.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {hasWebFolder ? (
                      <a
                        href={state.folderLinks.websiteAndCanvaLinks}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border studio-hairline bg-[#0B0C0F] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60"
                      >
                        <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                        View Project Files
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenLinkManager('websiteAndCanvaLinks')}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border studio-hairline bg-[#0B0C0F] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60"
                      >
                        <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                        Open Folder
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenLinkManager('websiteAndCanvaLinks')}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#3B82F6]/40 bg-[#2563EB]/10 px-3.5 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:bg-[#2563EB]/20 whitespace-nowrap shrink-0"
                    >
                      <Plus className="h-3.5 w-3.5 text-[#3B82F6]" />
                      Manage Folder
                    </button>
                  </div>
                </div>
                <div className="overflow-hidden rounded-xl border studio-hairline lg:col-span-5">
                  <img
                    src={PERSONAL_PROFILE.studioAssets.webDevStudioRender}
                    alt="Responsive desktop and mobile website presentation"
                    referrerPolicy="no-referrer"
                    className="h-44 w-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                {websiteProjects.map((site) => {
                  const hasLiveSite = !isPlaceholderValue(site.links.liveWebsite);
                  const hasFile = !isPlaceholderValue(site.links.googleDrive);
                  const cleanLinks =
                    hasLiveSite || hasFile
                      ? {
                          liveWebsite: hasLiveSite ? site.links.liveWebsite : undefined,
                          googleDrive: hasFile ? site.links.googleDrive : undefined,
                        }
                      : undefined;

                  return (
                    <Tilt3DCard key={site.id} maxTilt={4}>
                      <article className="flex h-full flex-col overflow-hidden rounded-2xl border studio-hairline bg-[#13151B]">
                        <button
                          type="button"
                          onClick={() =>
                            onSelectProject({
                              title: site.title,
                              category: site.category,
                              status: site.status,
                              driveFolder: site.driveFolder,
                              description: site.overview,
                              objective: site.objective,
                              contribution: site.contribution,
                              toolsUsed: site.toolsUsed,
                              images: [site.imageUrl],
                              variant: 'web',
                              aspectRatioClass: 'aspect-[16/10]',
                              links: cleanLinks,
                            })
                          }
                          className="aspect-[16/10] w-full overflow-hidden border-b studio-hairline text-left"
                        >
                          <SmartImage
                            src={site.imageUrl}
                            alt={`${site.title} screenshot`}
                            title={site.title}
                            subtitle={site.category}
                            folderLabel={site.driveFolder}
                            variant="web"
                            className="h-full w-full"
                          />
                        </button>

                        <div className="flex flex-1 flex-col p-5">
                          <p className="text-xs text-[#A8B0BC]">
                            <span>{site.category}</span>
                            <span aria-hidden="true"> · </span>
                            <span className="text-[#3B82F6]">{site.status}</span>
                          </p>
                          <h4 className="mt-2 font-display text-lg font-semibold text-[#F5F3EE]">{site.title}</h4>
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A8B0BC]">{site.overview}</p>

                          <div className="mt-4 border-t studio-hairline pt-4">
                            <p className="text-xs text-[#A8B0BC]">{site.toolsUsed.join(' · ')}</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {hasLiveSite && (
                                <a
                                  href={site.links.liveWebsite}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#3B82F6]"
                                >
                                  <Globe className="h-3.5 w-3.5" />
                                  View Website
                                </a>
                              )}
                              {hasFile && (
                                <a
                                  href={site.links.googleDrive}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border studio-hairline bg-[#0B0C0F] px-3.5 py-1.5 text-xs font-medium text-[#D4D8E0] hover:border-[#3B82F6]/60"
                                >
                                  <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                                  View Files
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() =>
                                  onSelectProject({
                                    title: site.title,
                                    category: site.category,
                                    status: site.status,
                                    driveFolder: site.driveFolder,
                                    description: site.overview,
                                    objective: site.objective,
                                    contribution: site.contribution,
                                    toolsUsed: site.toolsUsed,
                                    images: [site.imageUrl],
                                    variant: 'web',
                                    aspectRatioClass: 'aspect-[16/10]',
                                    links: cleanLinks,
                                  })
                                }
                                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium ${
                                  hasLiveSite
                                    ? 'border studio-hairline bg-[#0B0C0F] text-[#D4D8E0] hover:border-[#3B82F6]/60'
                                    : 'bg-[#2563EB] text-white hover:bg-[#3B82F6]'
                                }`}
                              >
                                View Project
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    </Tilt3DCard>
                  );
                })}
              </div>
            </div>

            {/* Subsection 2: Canva Projects */}
            <div className="border-t studio-hairline pt-10">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#F5F3EE]">Canva Projects</h3>
                  <p className="mt-1 text-sm text-[#A8B0BC]">
                    Design kits, presentation decks, and template collections stored in your Website and Canva folder.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLinkManager('websiteAndCanvaLinks')}
                  className="inline-flex min-h-[38px] w-fit items-center gap-1.5 rounded-lg border border-[#3B82F6]/40 bg-[#2563EB]/10 px-3.5 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:bg-[#2563EB]/20 whitespace-nowrap shrink-0"
                >
                  <Plus className="h-3.5 w-3.5 text-[#3B82F6]" />
                  Manage Canva Folder
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {canvaProjects.map((canva) => {
                  const hasCanva = !isPlaceholderValue(canva.canvaLink);
                  const hasFile = !isPlaceholderValue(canva.driveLink);
                  const cleanLinks =
                    hasCanva || hasFile
                      ? {
                          canva: hasCanva ? canva.canvaLink : undefined,
                          googleDrive: hasFile ? canva.driveLink : undefined,
                        }
                      : undefined;

                  return (
                    <Tilt3DCard key={canva.id} maxTilt={4}>
                      <article className="flex h-full flex-col overflow-hidden rounded-2xl border studio-hairline bg-[#13151B]">
                        <button
                          type="button"
                          onClick={() =>
                            onSelectProject({
                              title: canva.title,
                              category: canva.category,
                              driveFolder: 'Website and Canva links',
                              description: canva.description,
                              toolsUsed: ['Canva'],
                              images: [canva.previewImageUrl],
                              variant: 'graphic',
                              links: cleanLinks,
                            })
                          }
                          className="aspect-[4/3] w-full overflow-hidden border-b studio-hairline text-left"
                        >
                          <SmartImage
                            src={canva.previewImageUrl}
                            alt={`${canva.title} Canva preview`}
                            title={canva.title}
                            subtitle={canva.category}
                            folderLabel="Website and Canva links"
                            variant="graphic"
                            className="h-full w-full"
                          />
                        </button>
                        <div className="flex flex-1 flex-col p-5">
                          <p className="text-xs text-[#A8B0BC]">{canva.category}</p>
                          <h4 className="mt-1.5 font-display text-lg font-semibold text-[#F5F3EE]">{canva.title}</h4>
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A8B0BC]">{canva.description}</p>
                          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t studio-hairline pt-4">
                            {hasCanva ? (
                              <a
                                href={canva.canvaLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#3B82F6]"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                                Open Canva Design
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  onSelectProject({
                                    title: canva.title,
                                    category: canva.category,
                                    driveFolder: 'Website and Canva links',
                                    description: canva.description,
                                    toolsUsed: ['Canva'],
                                    images: [canva.previewImageUrl],
                                    variant: 'graphic',
                                    links: cleanLinks,
                                  })
                                }
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#3B82F6]"
                              >
                                Inspect Project
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                            {hasFile && (
                              <a
                                href={canva.driveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[38px] items-center gap-1.5 text-xs text-[#A8B0BC] hover:text-[#F5F3EE]"
                              >
                                <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                                View Files
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    </Tilt3DCard>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
