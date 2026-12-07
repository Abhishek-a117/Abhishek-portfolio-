import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  FolderOpen,
  Globe,
  Upload,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ManagerSectionTarget } from './CategoryLinkManagerModal';
import { ExternalLinks, isPlaceholderValue } from '../data/portfolioData';
import SmartImage, { SmartImageVariant } from './SmartImage';

export interface LightboxProjectPayload {
  title: string;
  category: string;
  origin?: string;
  status?: string;
  driveFolder: string;
  description: string;
  objective?: string;
  contribution?: string;
  toolsUsed?: string[];
  images: string[];
  variant?: SmartImageVariant;
  accentColor?: string;
  links?: ExternalLinks;
  aspectRatioClass?: string;
}

interface ProjectLightboxModalProps {
  project: LightboxProjectPayload | null;
  onClose: () => void;
  onOpenEditingGuide?: () => void;
  onOpenLinkManager?: (target: ManagerSectionTarget) => void;
}

function folderToManagerKey(folder: string): ManagerSectionTarget {
  const lower = folder.toLowerCase();
  if (lower.includes('photograph')) return 'abhishekPhotographsPortfolio';
  if (lower.includes('automation')) return 'aiAutomationSystem';
  if (lower.includes('certif')) return 'certification';
  if (lower.includes('graphic')) return 'graphicDesignsForPortfolio';
  if (lower.includes('infographic')) return 'infographicsForPortfolio';
  if (lower.includes('social')) return 'socialMediaManagement';
  if (lower.includes('website') || lower.includes('canva')) return 'websiteAndCanvaLinks';
  if (lower.includes('thumbnail')) return 'youtubeAndInstagramThumbnail';
  return 'graphicDesignsForPortfolio';
}

export default function ProjectLightboxModal({
  project,
  onClose,
  onOpenLinkManager,
}: ProjectLightboxModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && project.images.length > 1) {
        setActiveImageIdx((prev) => (prev + 1) % project.images.length);
      }
      if (e.key === 'ArrowLeft' && project.images.length > 1) {
        setActiveImageIdx((prev) => (prev - 1 + project.images.length) % project.images.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const images = project.images.length > 0 ? project.images : ['[ADD PROJECT IMAGE HERE]'];
  const currentImage = images[activeImageIdx] || images[0];

  const hasLiveWebsite = !isPlaceholderValue(project.links?.liveWebsite);
  const hasCanva = !isPlaceholderValue(project.links?.canva);
  const hasGoogleDrive = !isPlaceholderValue(project.links?.googleDrive);
  const hasDocs = !isPlaceholderValue(project.links?.documentation);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border studio-hairline bg-[#111318] shadow-2xl lg:grid lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-right Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project preview"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-lg border studio-hairline bg-[#0B0C0F]/90 text-[#F5F3EE] transition-colors hover:border-[#3B82F6] focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: High-Resolution Media Frame */}
        <div className="relative flex flex-col justify-center bg-[#0B0C0F] p-5 sm:p-7 lg:col-span-7">
          <div
            className={`relative mx-auto w-full overflow-hidden rounded-xl border studio-hairline bg-[#13151B] ${
              project.aspectRatioClass || 'aspect-[4/3]'
            } max-h-[54vh]`}
          >
            <SmartImage
              src={currentImage}
              alt={`${project.title} preview ${activeImageIdx + 1}`}
              title={project.title}
              subtitle={
                images.length > 1
                  ? `Slide ${activeImageIdx + 1} of ${images.length} · ${project.driveFolder}`
                  : project.category
              }
              folderLabel={project.driveFolder}
              variant={project.variant || 'graphic'}
              accentColor={project.accentColor}
              className="h-full w-full"
              imgClassName="h-full w-full object-contain bg-[#0B0C0F]"
            />
          </div>

          {/* Multi-image Carousel Controls */}
          {images.length > 1 && (
            <div className="mt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border studio-hairline bg-[#13151B] px-3 py-1.5 text-xs font-medium text-[#D4D8E0] hover:border-[#3B82F6]/60 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>
              <span className="font-mono text-xs tabular-nums text-[#A8B0BC]">
                Image {activeImageIdx + 1} of {images.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveImageIdx((prev) => (prev + 1) % images.length)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border studio-hairline bg-[#13151B] px-3 py-1.5 text-xs font-medium text-[#D4D8E0] hover:border-[#3B82F6]/60 hover:text-white"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Right: Structured Project Brief */}
        <div className="flex flex-col overflow-y-auto border-t studio-hairline p-6 sm:p-7 lg:col-span-5 lg:border-l lg:border-t-0">
          <div className="pr-10">
            <p className="text-xs text-[#A8B0BC]">
              <span>{project.category}</span>
              {project.origin && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span>{project.origin}</span>
                </>
              )}
              {project.status && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span className="text-[#3B82F6]">{project.status}</span>
                </>
              )}
            </p>

            <h3 id="lightbox-title" className="mt-2 font-display text-2xl font-semibold text-[#F5F3EE]">
              {project.title}
            </h3>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#D4D8E0]">{project.description}</p>

          <div className="mt-6 space-y-4 border-t studio-hairline pt-5 text-sm">
            {project.objective && (
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#A8B0BC]">Project Objectives</p>
                <p className="mt-1 leading-relaxed text-[#D4D8E0]">{project.objective}</p>
              </div>
            )}

            {project.contribution && (
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#A8B0BC]">My Contribution</p>
                <p className="mt-1 leading-relaxed text-[#D4D8E0]">{project.contribution}</p>
              </div>
            )}

            {project.toolsUsed && project.toolsUsed.length > 0 && (
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#A8B0BC]">Tools Used</p>
                <p className="mt-1 text-sm text-[#F5F3EE]">{project.toolsUsed.join(' · ')}</p>
              </div>
            )}

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#A8B0BC]">Portfolio Folder</p>
              <p className="mt-1 font-mono text-xs text-[#D4D8E0]">{project.driveFolder}</p>
            </div>
          </div>

          {/* Action Links (Only shown when real files/URLs exist, plus folder upload manager) */}
          <div className="mt-6 flex flex-wrap gap-2.5 border-t studio-hairline pt-5">
            {hasLiveWebsite && (
              <a
                href={project.links?.liveWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#3B82F6]"
              >
                <Globe className="h-3.5 w-3.5" />
                View Website
              </a>
            )}

            {hasCanva && (
              <a
                href={project.links?.canva}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border studio-hairline bg-[#1A1D25] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#3B82F6]" />
                Open Canva Design
              </a>
            )}

            {hasGoogleDrive && (
              <a
                href={project.links?.googleDrive}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border studio-hairline bg-[#1A1D25] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60"
              >
                <FolderOpen className="h-3.5 w-3.5 text-[#A8B0BC]" />
                View File
              </a>
            )}

            {hasDocs && !hasGoogleDrive && (
              <a
                href={project.links?.documentation}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border studio-hairline bg-[#1A1D25] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60"
              >
                <FileText className="h-3.5 w-3.5 text-[#A8B0BC]" />
                Documentation
              </a>
            )}

            {onOpenLinkManager && (
              <button
                type="button"
                onClick={() => {
                  const target = folderToManagerKey(project.driveFolder);
                  onClose();
                  onOpenLinkManager(target);
                }}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#3B82F6]/40 bg-[#2563EB]/10 px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:bg-[#2563EB]/20"
              >
                <Upload className="h-3.5 w-3.5 text-[#3B82F6]" />
                Manage in Folder
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
