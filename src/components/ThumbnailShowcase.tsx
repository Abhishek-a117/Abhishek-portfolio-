import { ArrowUpRight, FolderOpen, MonitorPlay, Plus, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { ManagerSectionTarget } from './CategoryLinkManagerModal';
import { usePortfolioLinks } from '../context/PortfolioLinksContext';
import { isPlaceholderValue } from '../data/portfolioData';
import { LightboxProjectPayload } from './ProjectLightboxModal';
import SmartImage from './SmartImage';
import Tilt3DCard from './Tilt3DCard';

interface ThumbnailShowcaseProps {
  onSelectProject: (project: LightboxProjectPayload) => void;
  onOpenEditingGuide?: () => void;
  onOpenLinkManager: (target: ManagerSectionTarget) => void;
}

const NICHES = ['All', 'Fitness', 'Technology', 'Education', 'Digital Marketing'] as const;

export default function ThumbnailShowcase({
  onSelectProject,
  onOpenLinkManager,
}: ThumbnailShowcaseProps) {
  const { state, youtubeThumbnails, instagramReelsCovers } = usePortfolioLinks();
  const [selectedNiche, setSelectedNiche] = useState<(typeof NICHES)[number]>('All');

  const folderUrl = state.folderLinks.youtubeAndInstagramThumbnail;
  const hasFolderUrl = !isPlaceholderValue(folderUrl);

  const ytItems = youtubeThumbnails.filter(
    (item) => selectedNiche === 'All' || item.niche === selectedNiche
  );
  const igItems = instagramReelsCovers.filter(
    (item) => selectedNiche === 'All' || item.niche === selectedNiche
  );

  return (
    <section id="thumbnails" className="border-b studio-hairline bg-[#0B0C0F] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-[#3B82F6]">
              05. THUMBNAIL &amp; REELS COVER DESIGN
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F3EE] sm:text-4xl">
              Independent YouTube (16:9) &amp; Instagram Reels (9:16) galleries.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A8B0BC]">
              Folder: <span className="font-mono text-[#D4D8E0]">YouTube and Instagram thumbnail</span> · Each Instagram Reels cover is designed independently with distinct poses, facial expressions, headlines, and vertical hooks—never cropped from landscape YouTube thumbnails.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasFolderUrl ? (
              <a
                href={folderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border studio-hairline bg-[#13151B] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60 whitespace-nowrap shrink-0"
              >
                <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                View Project Files
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenLinkManager('youtubeAndInstagramThumbnail')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border studio-hairline bg-[#13151B] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60 whitespace-nowrap shrink-0"
              >
                <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                Open Folder
              </button>
            )}

            <button
              type="button"
              onClick={() => onOpenLinkManager('youtubeAndInstagramThumbnail')}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#3B82F6]/40 bg-[#2563EB]/10 px-3.5 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:bg-[#2563EB]/20 whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5 text-[#3B82F6]" />
              Manage Folder
            </button>

            {/* Niche Filter */}
            <div className="flex flex-wrap gap-1.5 rounded-lg border studio-hairline bg-[#13151B] p-1 shrink-0">
              {NICHES.map((niche) => (
                <button
                  key={niche}
                  type="button"
                  onClick={() => setSelectedNiche(niche)}
                  className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedNiche === niche
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#A8B0BC] hover:text-[#F5F3EE]'
                  }`}
                >
                  {niche}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery 1: YouTube Thumbnails (16:9 Landscape) */}
        <div className="mt-12">
          <div className="flex items-center justify-between border-b studio-hairline pb-4">
            <div className="flex items-center gap-2.5">
              <MonitorPlay className="h-5 w-5 text-[#3B82F6]" />
              <h3 className="font-display text-xl font-semibold text-[#F5F3EE]">
                YouTube Thumbnail Design
              </h3>
            </div>
            <span className="font-mono text-xs text-[#A8B0BC]">16:9 Landscape Format</span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ytItems.map((item) => {
              const hasFileOrLink = !isPlaceholderValue(item.driveLink);
              const hasCanva = !isPlaceholderValue(item.canvaLink);
              const projectLinks =
                hasFileOrLink || hasCanva
                  ? {
                      canva: hasCanva ? item.canvaLink : undefined,
                      googleDrive: hasFileOrLink ? item.driveLink : undefined,
                    }
                  : undefined;

              return (
                <Tilt3DCard key={item.id} maxTilt={4}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border studio-hairline bg-[#13151B]">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectProject({
                          title: item.title,
                          category: `YouTube Thumbnail · ${item.niche}`,
                          driveFolder: 'YouTube and Instagram thumbnail',
                          description: `${item.compositionNote} Pose & Expression: ${item.poseAndExpression}`,
                          objective: item.visualHook,
                          contribution:
                            'Portrait cutout integration (Abhishek photographs portfolio), headline contrast, and 16:9 composition.',
                          toolsUsed: item.toolsUsed,
                          images: [item.imageUrl],
                          variant: 'thumbnail-yt',
                          accentColor: item.accentTone,
                          aspectRatioClass: 'aspect-video',
                          links: projectLinks,
                        })
                      }
                      className="aspect-video w-full overflow-hidden border-b studio-hairline text-left"
                    >
                      <SmartImage
                        src={item.imageUrl}
                        alt={`YouTube 16:9 thumbnail design for ${item.niche}`}
                        title={`${item.niche} · 16:9 YouTube Hook`}
                        subtitle={item.visualHook}
                        folderLabel="16:9 Landscape"
                        variant="thumbnail-yt"
                        accentColor={item.accentTone}
                        className="h-full w-full"
                      />
                    </button>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs text-[#A8B0BC]">
                        <span>{item.niche}</span>
                        <span aria-hidden="true"> · </span>
                        <span>16:9 Landscape</span>
                      </p>
                      <h4 className="mt-1.5 font-display text-lg font-semibold text-[#F5F3EE]">{item.title}</h4>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A8B0BC]">{item.compositionNote}</p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t studio-hairline pt-4">
                        {hasFileOrLink ? (
                          <a
                            href={item.driveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border studio-hairline bg-[#0B0C0F] px-3 py-1.5 text-xs font-medium text-[#D4D8E0] transition-colors hover:border-[#3B82F6]/60 hover:text-white whitespace-nowrap shrink-0"
                          >
                            <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                            View Thumbnails
                          </a>
                        ) : (
                          <span className="text-xs text-[#A8B0BC]">{item.visualHook}</span>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            onSelectProject({
                              title: item.title,
                              category: `YouTube Thumbnail · ${item.niche}`,
                              driveFolder: 'YouTube and Instagram thumbnail',
                              description: `${item.compositionNote} Pose & Expression: ${item.poseAndExpression}`,
                              objective: item.visualHook,
                              contribution:
                                'Portrait cutout integration (Abhishek photographs portfolio), headline contrast, and 16:9 composition.',
                              toolsUsed: item.toolsUsed,
                              images: [item.imageUrl],
                              variant: 'thumbnail-yt',
                              accentColor: item.accentTone,
                              aspectRatioClass: 'aspect-video',
                              links: projectLinks,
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
        </div>

        {/* Gallery 2: Instagram Reels Cover Design (9:16 Vertical — Completely Independent) */}
        <div className="mt-16">
          <div className="flex items-center justify-between border-b studio-hairline pb-4">
            <div className="flex items-center gap-2.5">
              <Smartphone className="h-5 w-5 text-[#3B82F6]" />
              <h3 className="font-display text-xl font-semibold text-[#F5F3EE]">
                Instagram Reels Cover Design
              </h3>
            </div>
            <span className="font-mono text-xs text-[#A8B0BC]">9:16 Independent Vertical Format</span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {igItems.map((item) => {
              const hasFileOrLink = !isPlaceholderValue(item.driveLink);
              const hasCanva = !isPlaceholderValue(item.canvaLink);
              const projectLinks =
                hasFileOrLink || hasCanva
                  ? {
                      canva: hasCanva ? item.canvaLink : undefined,
                      googleDrive: hasFileOrLink ? item.driveLink : undefined,
                    }
                  : undefined;

              return (
                <Tilt3DCard key={item.id} maxTilt={5}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border studio-hairline bg-[#13151B]">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectProject({
                          title: item.title,
                          category: `Instagram Reels Cover · ${item.niche}`,
                          driveFolder: 'YouTube and Instagram thumbnail',
                          description: `${item.compositionNote} Pose & Expression: ${item.poseAndExpression}`,
                          objective: item.visualHook,
                          contribution:
                            'Independent 9:16 vertical composition using distinct portrait photography, safe-zone headline placement, and mobile visual hooks.',
                          toolsUsed: item.toolsUsed,
                          images: [item.imageUrl],
                          variant: 'thumbnail-ig',
                          accentColor: item.accentTone,
                          aspectRatioClass: 'aspect-[9/16] max-w-[280px]',
                          links: projectLinks,
                        })
                      }
                      className="aspect-[9/16] w-full overflow-hidden border-b studio-hairline text-left"
                    >
                      <SmartImage
                        src={item.imageUrl}
                        alt={`Instagram Reels 9:16 vertical cover design for ${item.niche}`}
                        title={`${item.niche} · 9:16 Reels Cover`}
                        subtitle={item.visualHook}
                        folderLabel="9:16 Vertical"
                        variant="thumbnail-ig"
                        accentColor={item.accentTone}
                        className="h-full w-full"
                      />
                    </button>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs text-[#A8B0BC]">
                        <span>{item.niche}</span>
                        <span aria-hidden="true"> · </span>
                        <span>9:16 Vertical</span>
                      </p>
                      <h4 className="mt-1.5 font-display text-base font-semibold text-[#F5F3EE]">{item.title}</h4>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-[#A8B0BC]">
                        {item.poseAndExpression}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t studio-hairline pt-3">
                        {hasFileOrLink ? (
                          <a
                            href={item.driveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border studio-hairline bg-[#0B0C0F] px-3 py-1.5 text-xs font-medium text-[#D4D8E0] transition-colors hover:border-[#3B82F6]/60 hover:text-white whitespace-nowrap shrink-0"
                          >
                            <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                            View Thumbnails
                          </a>
                        ) : (
                          <span className="text-[11px] text-[#A8B0BC]">9:16 Cover</span>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            onSelectProject({
                              title: item.title,
                              category: `Instagram Reels Cover · ${item.niche}`,
                              driveFolder: 'YouTube and Instagram thumbnail',
                              description: `${item.compositionNote} Pose & Expression: ${item.poseAndExpression}`,
                              objective: item.visualHook,
                              contribution:
                                'Independent 9:16 vertical composition using distinct portrait photography, safe-zone headline placement, and mobile visual hooks.',
                              toolsUsed: item.toolsUsed,
                              images: [item.imageUrl],
                              variant: 'thumbnail-ig',
                              accentColor: item.accentTone,
                              aspectRatioClass: 'aspect-[9/16] max-w-[280px]',
                              links: projectLinks,
                            })
                          }
                          className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#3B82F6] hover:text-[#60A5FA]"
                        >
                          Inspect
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
