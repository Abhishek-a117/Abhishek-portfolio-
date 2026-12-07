import { FolderOpen, GraduationCap, Layers, Plus } from 'lucide-react';
import { ManagerSectionTarget } from './CategoryLinkManagerModal';
import { usePortfolioLinks } from '../context/PortfolioLinksContext';
import { isPlaceholderValue, PERSONAL_PROFILE } from '../data/portfolioData';
import SmartImage from './SmartImage';
import Tilt3DCard from './Tilt3DCard';

interface AboutSectionProps {
  onOpenEditingGuide?: () => void;
  onOpenLinkManager: (target: ManagerSectionTarget) => void;
}

export default function AboutSection({ onOpenLinkManager }: AboutSectionProps) {
  const { state, aboutPortraitUrl, uploadProjectPreview } = usePortfolioLinks();
  const folderUrl = state.folderLinks.abhishekPhotographsPortfolio;
  const hasFolderUrl = !isPlaceholderValue(folderUrl);

  return (
    <section id="about" className="border-b studio-hairline bg-[#0B0C0F] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Left: Secondary Portrait Frame */}
          <div className="lg:col-span-5">
            <Tilt3DCard maxTilt={5} className="h-full">
              <div className="h-[380px] w-full overflow-hidden rounded-2xl border studio-hairline bg-[#13151B] sm:h-[440px] lg:h-full lg:min-h-[440px]">
                <SmartImage
                  src={aboutPortraitUrl}
                  alt="Abhishek Yadav secondary portrait"
                  title="Secondary Studio Portrait"
                  subtitle="Stored in Abhishek photographs portfolio"
                  folderLabel={PERSONAL_PROFILE.photographsFolderName}
                  variant="portrait"
                  allowLocalPreview
                  onUploadPhoto={(file) => void uploadProjectPreview('photo-about-secondary', file)}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-top"
                />
              </div>
            </Tilt3DCard>
          </div>

          {/* Right: Narrative, Education & DigiPivot India */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="font-mono text-xs tracking-wider text-[#3B82F6]">01. ABOUT ME</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F3EE] sm:text-4xl">
              Creativity, practical execution, and continuous learning.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#D4D8E0]">
              {PERSONAL_PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Education & DigiPivot Programme */}
            <div className="mt-8 grid grid-cols-1 gap-5 border-t studio-hairline pt-8 sm:grid-cols-2">
              <div className="rounded-xl border studio-hairline bg-[#13151B] p-5">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#F5F3EE]">
                  <GraduationCap className="h-4 w-4 text-[#3B82F6]" />
                  <span>Education</span>
                </div>
                <p className="mt-2.5 text-sm font-medium text-[#F5F3EE]">{PERSONAL_PROFILE.education.degree}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#A8B0BC]">{PERSONAL_PROFILE.education.university}</p>
              </div>

              <div className="rounded-xl border studio-hairline bg-[#13151B] p-5">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#F5F3EE]">
                  <Layers className="h-4 w-4 text-[#3B82F6]" />
                  <span>Programme Affiliation</span>
                </div>
                <p className="mt-2.5 text-sm font-medium text-[#F5F3EE]">
                  {PERSONAL_PROFILE.programmeAffiliation.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#A8B0BC]">
                  {PERSONAL_PROFILE.programmeAffiliation.details}
                </p>
              </div>
            </div>

            {/* Professional Interests & Photographs Folder */}
            <div className="mt-8 border-t studio-hairline pt-6">
              <p className="text-xs font-medium uppercase tracking-wider text-[#A8B0BC]">Professional Interests</p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D4D8E0]">
                {PERSONAL_PROFILE.professionalInterests.join(' · ')}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {hasFolderUrl ? (
                  <a
                    href={folderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border studio-hairline bg-[#13151B] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60"
                  >
                    <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                    View Project Files
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenLinkManager('abhishekPhotographsPortfolio')}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border studio-hairline bg-[#13151B] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60"
                  >
                    <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                    Open Folder
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onOpenLinkManager('abhishekPhotographsPortfolio')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#3B82F6]/40 bg-[#2563EB]/10 px-3.5 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:bg-[#2563EB]/20"
                >
                  <Plus className="h-3.5 w-3.5 text-[#3B82F6]" />
                  Manage Folder
                </button>

                <span className="text-xs text-[#A8B0BC]">
                  Folder: {PERSONAL_PROFILE.photographsFolderName}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
