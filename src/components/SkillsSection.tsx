import { useState } from 'react';
import { SKILLS_AND_TOOLS } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState<'skills' | 'tools'>('skills');

  return (
    <section id="skills" className="border-b studio-hairline bg-[#0F1116] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wider text-[#3B82F6]">02. CAPABILITIES &amp; STACK</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F3EE] sm:text-4xl">
              Practical skills and everyday creative tools.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A8B0BC]">
              Focused on clear visual communication, social media execution, web builds, and repeatable AI workflows—without inflated ratings or synthetic scores.
            </p>
          </div>

          {/* Segmented Interactive Switcher */}
          <div
            role="tablist"
            aria-label="Skills and tools switcher"
            className="inline-flex w-fit items-center gap-1 rounded-lg border studio-hairline bg-[#13151B] p-1 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'skills'}
              onClick={() => setActiveTab('skills')}
              className={`min-h-[40px] rounded-md px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'skills'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#A8B0BC] hover:text-[#F5F3EE]'
              }`}
            >
              Core Skills (12)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'tools'}
              onClick={() => setActiveTab('tools')}
              className={`min-h-[40px] rounded-md px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'tools'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#A8B0BC] hover:text-[#F5F3EE]'
              }`}
            >
              Tools &amp; Platforms (8)
            </button>
          </div>
        </div>

        {/* Skills Grid */}
        {activeTab === 'skills' ? (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS_AND_TOOLS.skills.map((skill, idx) => (
              <Tilt3DCard key={skill.name} maxTilt={4}>
                <div className="h-full rounded-xl border studio-hairline bg-[#13151B] p-5 transition-colors hover:border-[#3B82F6]/45">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-base font-semibold text-[#F5F3EE]">{skill.name}</h3>
                    <span className="font-mono text-xs tabular-nums text-[#A8B0BC]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#A8B0BC]">{skill.focus}</p>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS_AND_TOOLS.tools.map((tool, idx) => (
              <Tilt3DCard key={tool.name} maxTilt={5}>
                <div className="h-full rounded-xl border studio-hairline bg-[#13151B] p-5 transition-colors hover:border-[#3B82F6]/45">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-base font-semibold text-[#F5F3EE]">{tool.name}</h3>
                    <span className="font-mono text-xs tabular-nums text-[#3B82F6]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A8B0BC]">{tool.role}</p>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
