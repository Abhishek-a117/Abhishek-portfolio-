/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import AboutSection from './components/AboutSection';
import AIAutomationSection from './components/AIAutomationSection';
import CategoryLinkManagerModal, { ManagerSectionTarget } from './components/CategoryLinkManagerModal';
import CertificationsSection from './components/CertificationsSection';
import ContactFooter from './components/ContactFooter';
import EditingGuideModal from './components/EditingGuideModal';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import PortfolioHub from './components/PortfolioHub';
import ProjectLightboxModal, { LightboxProjectPayload } from './components/ProjectLightboxModal';
import SkillsSection from './components/SkillsSection';
import ThumbnailShowcase from './components/ThumbnailShowcase';
import { PortfolioLinksProvider } from './context/PortfolioLinksContext';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<LightboxProjectPayload | null>(null);
  const [editingGuideOpen, setEditingGuideOpen] = useState(false);
  const [linkManagerTarget, setLinkManagerTarget] = useState<ManagerSectionTarget | null>(null);

  return (
    <PortfolioLinksProvider>
      <div className="min-h-screen bg-[#0B0C0F] text-[#F5F3EE]">
        <Navbar />

        <main>
          <Hero
            onOpenEditingGuide={() => setEditingGuideOpen(true)}
            onOpenLinkManager={(target) => setLinkManagerTarget(target)}
          />
          <AboutSection
            onOpenEditingGuide={() => setEditingGuideOpen(true)}
            onOpenLinkManager={(target) => setLinkManagerTarget(target)}
          />
          <SkillsSection />
          <AIAutomationSection
            onSelectProject={setSelectedProject}
            onOpenEditingGuide={() => setEditingGuideOpen(true)}
            onOpenLinkManager={(target) => setLinkManagerTarget(target)}
          />
          <PortfolioHub
            onSelectProject={setSelectedProject}
            onOpenEditingGuide={() => setEditingGuideOpen(true)}
            onOpenLinkManager={(target) => setLinkManagerTarget(target)}
          />
          <ThumbnailShowcase
            onSelectProject={setSelectedProject}
            onOpenEditingGuide={() => setEditingGuideOpen(true)}
            onOpenLinkManager={(target) => setLinkManagerTarget(target)}
          />
          <CertificationsSection
            onSelectProject={setSelectedProject}
            onOpenEditingGuide={() => setEditingGuideOpen(true)}
            onOpenLinkManager={(target) => setLinkManagerTarget(target)}
          />
        </main>

        <ContactFooter
          onOpenEditingGuide={() => setEditingGuideOpen(true)}
          onOpenLinkManager={(target) => setLinkManagerTarget(target)}
        />

        <ProjectLightboxModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenEditingGuide={() => setEditingGuideOpen(true)}
          onOpenLinkManager={(target) => setLinkManagerTarget(target)}
        />

        <EditingGuideModal
          open={editingGuideOpen}
          onClose={() => setEditingGuideOpen(false)}
        />

        <CategoryLinkManagerModal
          open={linkManagerTarget !== null}
          initialTarget={linkManagerTarget || 'abhishekPhotographsPortfolio'}
          onClose={() => setLinkManagerTarget(null)}
        />
      </div>
    </PortfolioLinksProvider>
  );
}
