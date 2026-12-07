import { ArrowRight, CheckCircle2, FolderOpen, Plus, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { ManagerSectionTarget } from './CategoryLinkManagerModal';
import { usePortfolioLinks } from '../context/PortfolioLinksContext';
import { isPlaceholderValue, PERSONAL_PROFILE } from '../data/portfolioData';
import { LightboxProjectPayload } from './ProjectLightboxModal';
import SmartImage from './SmartImage';
import Tilt3DCard from './Tilt3DCard';

interface AIAutomationSectionProps {
  onSelectProject: (project: LightboxProjectPayload) => void;
  onOpenEditingGuide?: () => void;
  onOpenLinkManager: (target: ManagerSectionTarget) => void;
}

export default function AIAutomationSection({
  onSelectProject,
  onOpenLinkManager,
}: AIAutomationSectionProps) {
  const { aiAutomation } = usePortfolioLinks();
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const activeStage = aiAutomation.workflowStages[activeStageIdx];
  const hasFolderUrl = !isPlaceholderValue(aiAutomation.folderLink);

  return (
    <section id="ai-automation" className="border-b studio-hairline bg-[#0B0C0F] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header + Studio 3D Visualization */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="font-mono text-xs tracking-wider text-[#3B82F6]">
              03. AI AUTOMATION SYSTEM · DRIVE FOLDER
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F3EE] sm:text-4xl">
              Connecting Google Sheets, Gemini AI, and Make.com into structured content workflows.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A8B0BC]">
              Built to turn raw content topics into captions, scripts, hashtags, and calls to action inside a reviewable spreadsheet pipeline—clearly separating completed workflows from active experiments.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {hasFolderUrl ? (
                <a
                  href={aiAutomation.folderLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border studio-hairline bg-[#13151B] px-4 py-2 text-sm font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60"
                >
                  <FolderOpen className="h-4 w-4 text-[#3B82F6]" />
                  View Project Files
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenLinkManager('aiAutomationSystem')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border studio-hairline bg-[#13151B] px-4 py-2 text-sm font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60"
                >
                  <FolderOpen className="h-4 w-4 text-[#3B82F6]" />
                  Open Folder
                </button>
              )}

              <button
                type="button"
                onClick={() => onOpenLinkManager('aiAutomationSystem')}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#3B82F6]/40 bg-[#2563EB]/10 px-3.5 py-2 text-xs font-medium text-[#F5F3EE] transition-colors hover:bg-[#2563EB]/20 whitespace-nowrap shrink-0"
              >
                <Plus className="h-3.5 w-3.5 text-[#3B82F6]" />
                Manage Folder
              </button>

              <span className="text-xs text-[#A8B0BC]">
                Google Sheets · Google Gemini · Make.com · Prompt Engineering
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Tilt3DCard maxTilt={5} className="h-full">
              <div className="relative h-64 w-full overflow-hidden rounded-2xl border studio-hairline bg-[#13151B] lg:h-full lg:min-h-[260px]">
                <img
                  src={PERSONAL_PROFILE.studioAssets.automationVisual}
                  alt="Isometric 3D visualization of connected AI automation workflow modules"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0C0F]/85 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#D4D8E0]">
                  <span>Social Media Automation Architecture</span>
                  <span className="font-mono text-[#3B82F6]">6 Active Stages</span>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>

        {/* Interactive Workflow Diagram */}
        <div className="mt-12 rounded-2xl border studio-hairline bg-[#13151B] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b studio-hairline pb-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F5F3EE]">
                Implemented Automation Pipeline
              </h3>
              <p className="mt-1 text-xs text-[#A8B0BC]">
                Select any stage below to inspect the tool, input, and quality step.
              </p>
            </div>
            <span className="font-mono text-xs text-[#A8B0BC]">
              Topic → Sheets → Gemini → Content → Review → Updated Sheet
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {aiAutomation.workflowStages.map((stage, idx) => {
              const isActive = idx === activeStageIdx;
              return (
                <button
                  key={stage.stepNumber}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  className={`group relative flex flex-col items-start rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                    isActive
                      ? 'border-[#3B82F6] bg-[#1A1F2B] shadow-[0_12px_30px_-10px_rgba(37,99,235,0.35)]'
                      : 'studio-hairline bg-[#0F1116] hover:border-[#A8B0BC]/40'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isActive ? 'text-[#3B82F6]' : 'text-[#A8B0BC]'
                      }`}
                    >
                      {stage.stepNumber}
                    </span>
                    {idx < aiAutomation.workflowStages.length - 1 && (
                      <ArrowRight className="hidden h-3.5 w-3.5 text-[#A8B0BC]/60 lg:block" />
                    )}
                  </div>
                  <p className="mt-3 font-display text-sm font-semibold text-[#F5F3EE]">{stage.title}</p>
                  <p className="mt-1 text-xs text-[#A8B0BC]">{stage.tool}</p>
                </button>
              );
            })}
          </div>

          {/* Active Stage Details */}
          <div className="mt-6 grid grid-cols-1 gap-6 rounded-xl border studio-hairline bg-[#0B0C0F] p-5 sm:p-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#3B82F6]">
                Stage {activeStage.stepNumber} · {activeStage.tool}
              </p>
              <h4 className="mt-1.5 font-display text-xl font-semibold text-[#F5F3EE]">
                {activeStage.title}
              </h4>
              <p className="mt-2 text-sm text-[#D4D8E0]">{activeStage.summary}</p>
            </div>
            <div className="flex items-center border-t studio-hairline pt-4 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              <p className="text-sm leading-relaxed text-[#A8B0BC]">{activeStage.details}</p>
            </div>
          </div>
        </div>

        {/* Automation Project Cards (Completed vs Experiment) */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {aiAutomation.projects.map((proj) => {
            const hasFileOrLink = !isPlaceholderValue(proj.driveLink);
            return (
              <Tilt3DCard key={proj.id} maxTilt={4}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border studio-hairline bg-[#13151B]">
                  <div className="aspect-[16/9] w-full overflow-hidden border-b studio-hairline">
                    <SmartImage
                      src={proj.screenshotUrl}
                      alt={`${proj.title} workflow preview`}
                      title={proj.title}
                      subtitle={proj.toolsUsed.join(' · ')}
                      folderLabel={proj.driveFolder}
                      variant="automation"
                      className="h-full w-full"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs text-[#A8B0BC]">
                      <span>{proj.driveFolder}</span>
                      <span aria-hidden="true"> · </span>
                      <span className={proj.status === 'Completed' ? 'text-[#3B82F6]' : 'text-[#D4D8E0]'}>
                        {proj.status}
                      </span>
                    </p>

                    <h3 className="mt-2 font-display text-xl font-semibold text-[#F5F3EE]">{proj.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#D4D8E0]">{proj.description}</p>

                    <ul className="mt-4 space-y-1.5 text-xs text-[#A8B0BC]">
                      {proj.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3B82F6]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t studio-hairline pt-4">
                      <span className="text-xs text-[#A8B0BC]">{proj.toolsUsed.join(' · ')}</span>
                      <div className="flex flex-wrap items-center gap-2">
                        {hasFileOrLink && (
                          <a
                            href={proj.driveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border studio-hairline bg-[#0B0C0F] px-3.5 py-2 text-xs font-medium text-[#D4D8E0] transition-colors hover:border-[#3B82F6]/60 hover:text-white whitespace-nowrap shrink-0"
                          >
                            <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
                            View Project Files
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            onSelectProject({
                              title: proj.title,
                              category: 'AI & Automation',
                              status: proj.status,
                              driveFolder: proj.driveFolder,
                              description: proj.description,
                              objective: proj.objective,
                              contribution: proj.contribution,
                              toolsUsed: proj.toolsUsed,
                              images: [proj.screenshotUrl],
                              variant: 'automation',
                              aspectRatioClass: 'aspect-[16/9]',
                              links: hasFileOrLink ? { googleDrive: proj.driveLink } : undefined,
                            })
                          }
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#3B82F6] whitespace-nowrap shrink-0"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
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
    </section>
  );
}
