import { Download, ExternalLink, Mail, MessageSquare, Plus, Upload } from 'lucide-react';
import { ManagerSectionTarget } from './CategoryLinkManagerModal';
import { usePortfolioLinks } from '../context/PortfolioLinksContext';
import { isPlaceholderValue, PERSONAL_PROFILE } from '../data/portfolioData';

interface ContactFooterProps {
  onOpenEditingGuide?: () => void;
  onOpenLinkManager: (target: ManagerSectionTarget) => void;
}

export default function ContactFooter({ onOpenLinkManager }: ContactFooterProps) {
  const { contact, uploadedResume } = usePortfolioLinks();

  const hasEmail = !isPlaceholderValue(contact.email);
  const hasLinkedin = !isPlaceholderValue(contact.linkedinUrl);
  const hasWhatsapp = !isPlaceholderValue(contact.whatsappUrl);
  const hasResumeUrl = !isPlaceholderValue(contact.resumeDownloadUrl);
  const hasResume = Boolean(uploadedResume) || hasResumeUrl;

  return (
    <footer id="contact" className="bg-[#0B0C0F]">
      {/* Contact Section */}
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-10 rounded-2xl border studio-hairline bg-[#13151B] p-7 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wider text-[#3B82F6]">07. CONTACT &amp; RESUME</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F3EE] sm:text-4xl">
              Let&apos;s connect on digital marketing, design, or AI automation projects.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A8B0BC]">
              Open to entry-level opportunities, creative collaborations, and practical digital marketing or content automation projects.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {hasEmail ? (
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3B82F6]"
                >
                  <Mail className="h-4 w-4" />
                  Send Email
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenLinkManager('contact')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#3B82F6]"
                >
                  <Mail className="h-4 w-4" />
                  Add Contact Info
                </button>
              )}

              {hasResume ? (
                <a
                  href={uploadedResume ? uploadedResume.url : contact.resumeDownloadUrl}
                  download={uploadedResume ? uploadedResume.name : undefined}
                  target={uploadedResume ? undefined : '_blank'}
                  rel={uploadedResume ? undefined : 'noopener noreferrer'}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border studio-hairline bg-[#0B0C0F] px-5 py-2.5 text-sm font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60"
                >
                  <Download className="h-4 w-4 text-[#3B82F6]" />
                  Download Resume
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenLinkManager('contact')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border studio-hairline bg-[#0B0C0F] px-5 py-2.5 text-sm font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60"
                >
                  <Upload className="h-4 w-4 text-[#3B82F6]" />
                  Upload Resume
                </button>
              )}

              {hasLinkedin && (
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border studio-hairline bg-[#0B0C0F] px-5 py-2.5 text-sm font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60"
                >
                  <ExternalLink className="h-4 w-4 text-[#3B82F6]" />
                  LinkedIn
                </a>
              )}

              {hasWhatsapp && (
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border studio-hairline bg-[#0B0C0F] px-4 py-2.5 text-sm font-medium text-[#D4D8E0] transition-colors hover:border-[#3B82F6]/60"
                >
                  <MessageSquare className="h-4 w-4 text-[#A8B0BC]" />
                  WhatsApp
                </a>
              )}
            </div>
          </div>

          {/* Right: Clean Contact & Resume Summary */}
          <div className="flex flex-col justify-between gap-4 border-t studio-hairline pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A8B0BC]">Location</p>
                <p className="mt-1 text-sm font-medium text-[#F5F3EE]">{PERSONAL_PROFILE.contact.location}</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider text-[#A8B0BC]">Email</p>
                <p className="mt-1 font-mono text-xs text-[#D4D8E0]">
                  {hasEmail ? contact.email : 'Available on request'}
                </p>
              </div>

              {hasLinkedin && (
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A8B0BC]">LinkedIn</p>
                  <p className="mt-1 truncate font-mono text-xs text-[#D4D8E0]">{contact.linkedinUrl}</p>
                </div>
              )}

              <div>
                <p className="text-xs uppercase tracking-wider text-[#A8B0BC]">Resume</p>
                <p className="mt-1 truncate font-mono text-xs text-[#D4D8E0]">
                  {uploadedResume
                    ? `${uploadedResume.name} (Ready for download)`
                    : hasResumeUrl
                      ? contact.resumeDownloadUrl
                      : 'Ready to upload'}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onOpenLinkManager('contact')}
                className="inline-flex min-h-[40px] w-fit items-center gap-1.5 rounded-lg border border-[#3B82F6]/40 bg-[#2563EB]/10 px-4 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:bg-[#2563EB]/20"
              >
                <Plus className="h-3.5 w-3.5 text-[#3B82F6]" />
                Upload Resume &amp; Contact
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Editorial Footer */}
      <div className="border-t studio-hairline">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-7 text-xs text-[#A8B0BC] sm:flex-row sm:items-center sm:px-8">
          <p>© {new Date().getFullYear()} Abhishek Yadav. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#about" className="hover:text-[#F5F3EE]">
              About
            </a>
            <a href="#ai-automation" className="hover:text-[#F5F3EE]">
              AI Automation
            </a>
            <a href="#projects" className="hover:text-[#F5F3EE]">
              Projects
            </a>
            <a href="#thumbnails" className="hover:text-[#F5F3EE]">
              Thumbnails
            </a>
            <a href="#certifications" className="hover:text-[#F5F3EE]">
              Certifications
            </a>
            <button
              type="button"
              onClick={() => onOpenLinkManager('abhishekPhotographsPortfolio')}
              className="text-[#3B82F6] hover:underline"
            >
              Manage Folders
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
