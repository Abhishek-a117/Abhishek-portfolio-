import { Award, ExternalLink, FolderOpen, Plus } from 'lucide-react';
import { ManagerSectionTarget } from './CategoryLinkManagerModal';
import { usePortfolioLinks } from '../context/PortfolioLinksContext';
import { isPlaceholderValue } from '../data/portfolioData';
import { LightboxProjectPayload } from './ProjectLightboxModal';
import SmartImage from './SmartImage';
import Tilt3DCard from './Tilt3DCard';

interface CertificationsSectionProps {
  onSelectProject: (project: LightboxProjectPayload) => void;
  onOpenEditingGuide?: () => void;
  onOpenLinkManager: (target: ManagerSectionTarget) => void;
}

export default function CertificationsSection({
  onSelectProject,
  onOpenLinkManager,
}: CertificationsSectionProps) {
  const { state, certifications } = usePortfolioLinks();
  const certFolderUrl = state.folderLinks.certification;
  const hasCertFolderUrl = !isPlaceholderValue(certFolderUrl);

  return (
    <section id="certifications" className="border-b studio-hairline bg-[#0F1116] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-[#3B82F6]">
              06. CERTIFICATIONS &amp; PROGRAMMES
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F3EE] sm:text-4xl">
              Structured learning and verified programme credentials.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A8B0BC]">
              Folder: <span className="font-mono text-[#D4D8E0]">Certification</span> · Dedicated records for completed certificates and programme affiliations without fabricated numbers or dates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasCertFolderUrl ? (
              <a
                href={certFolderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] w-fit items-center gap-2 rounded-lg border studio-hairline bg-[#13151B] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60 whitespace-nowrap shrink-0"
              >
                <FolderOpen className="h-4 w-4 text-[#3B82F6]" />
                View Project Files
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenLinkManager('certification')}
                className="inline-flex min-h-[42px] w-fit items-center gap-2 rounded-lg border studio-hairline bg-[#13151B] px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60 whitespace-nowrap shrink-0"
              >
                <FolderOpen className="h-4 w-4 text-[#3B82F6]" />
                Open Folder
              </button>
            )}

            <button
              type="button"
              onClick={() => onOpenLinkManager('certification')}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#3B82F6]/40 bg-[#2563EB]/10 px-3.5 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:bg-[#2563EB]/20 whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5 text-[#3B82F6]" />
              Manage Folder
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {certifications.map((cert) => {
            const hasDate = !isPlaceholderValue(cert.completionDate);
            const hasCertFileOrLink = !isPlaceholderValue(cert.certificateLink);
            return (
              <Tilt3DCard key={cert.id} maxTilt={4}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border studio-hairline bg-[#13151B]">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectProject({
                        title: cert.title,
                        category: cert.issuer,
                        driveFolder: cert.driveFolder,
                        description: cert.programmeDetails,
                        images: [cert.certificateImageUrl],
                        variant: 'certificate',
                        aspectRatioClass: 'aspect-[4/3]',
                        links: hasCertFileOrLink ? { googleDrive: cert.certificateLink } : undefined,
                      })
                    }
                    className="aspect-[16/9] w-full overflow-hidden border-b studio-hairline text-left"
                  >
                    <SmartImage
                      src={cert.certificateImageUrl}
                      alt={`${cert.title} certificate preview`}
                      title={cert.title}
                      subtitle={cert.issuer}
                      folderLabel={cert.driveFolder}
                      variant="certificate"
                      className="h-full w-full"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3 text-xs text-[#A8B0BC]">
                      <span>{cert.issuer}</span>
                      {hasDate && <span className="font-mono tabular-nums">{cert.completionDate}</span>}
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold text-[#F5F3EE]">{cert.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A8B0BC]">
                      {cert.programmeDetails}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t studio-hairline pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#A8B0BC]">
                        <Award className="h-3.5 w-3.5 text-[#3B82F6]" />
                        {hasDate ? `Completed: ${cert.completionDate}` : cert.driveFolder}
                      </span>

                      {hasCertFileOrLink ? (
                        <a
                          href={cert.certificateLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#3B82F6]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          View Certificate
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            onSelectProject({
                              title: cert.title,
                              category: cert.issuer,
                              driveFolder: cert.driveFolder,
                              description: cert.programmeDetails,
                              images: [cert.certificateImageUrl],
                              variant: 'certificate',
                              aspectRatioClass: 'aspect-[4/3]',
                            })
                          }
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#3B82F6]"
                        >
                          View Details
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
