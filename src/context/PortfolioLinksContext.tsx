import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AI_AUTOMATION_DATA,
  AutomationProject,
  CANVA_PROJECTS_DATA,
  CanvaProjectItem,
  CERTIFICATIONS_DATA,
  CertificationItem,
  GRAPHIC_DESIGNS_DATA,
  GraphicDesignItem,
  INFOGRAPHICS_DATA,
  InfographicItem,
  INSTAGRAM_REELS_COVERS_DATA,
  PERSONAL_PROFILE,
  SOCIAL_MEDIA_CASE_STUDY,
  SocialMediaCaseStudy,
  ThumbnailShowcaseItem,
  WEBSITE_PROJECTS_DATA,
  WebsiteProjectItem,
  YOUTUBE_THUMBNAILS_DATA,
} from '../data/portfolioData';
import {
  EditableLinkProject,
  GOOGLE_DRIVE_FOLDER_LINKS,
  isUnlinkedPlaceholder,
  PORTFOLIO_CATEGORY_LINKS,
} from '../data/portfolioLinks';
import {
  clearAllFilesFromStore,
  deleteFileFromStore,
  getAllFilesFromStore,
  saveFileToStore,
} from '../utils/fileStore';

export type CategoryKey = keyof typeof GOOGLE_DRIVE_FOLDER_LINKS;

export interface ContactOverrides {
  email: string;
  linkedinUrl: string;
  whatsappUrl: string;
  resumeDownloadUrl: string;
}

export interface StoredPortfolioState {
  folderLinks: Record<CategoryKey, string>;
  projectsByCategory: Record<CategoryKey, EditableLinkProject[]>;
  contact: ContactOverrides;
}

export interface UploadedFileEntry {
  url: string;
  name: string;
  type: string;
}

const STORAGE_KEY = 'abhishek_portfolio_links_v1';

function buildInitialState(): StoredPortfolioState {
  const projectsByCategory = {} as Record<CategoryKey, EditableLinkProject[]>;
  (Object.keys(PORTFOLIO_CATEGORY_LINKS) as CategoryKey[]).forEach((key) => {
    projectsByCategory[key] = PORTFOLIO_CATEGORY_LINKS[key].projects.map((p) => ({ ...p }));
  });

  return {
    folderLinks: { ...GOOGLE_DRIVE_FOLDER_LINKS },
    projectsByCategory,
    contact: {
      email: PERSONAL_PROFILE.contact.email,
      linkedinUrl: PERSONAL_PROFILE.contact.linkedinUrl,
      whatsappUrl: PERSONAL_PROFILE.contact.whatsappUrl,
      resumeDownloadUrl: PERSONAL_PROFILE.contact.resumeDownloadUrl,
    },
  };
}

function loadState(): StoredPortfolioState {
  const fallback = buildInitialState();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StoredPortfolioState>;

    const mergedFolders = { ...fallback.folderLinks, ...(parsed.folderLinks || {}) };
    const mergedProjects = { ...fallback.projectsByCategory };

    if (parsed.projectsByCategory) {
      (Object.keys(fallback.projectsByCategory) as CategoryKey[]).forEach((key) => {
        const savedList = parsed.projectsByCategory?.[key];
        if (Array.isArray(savedList) && savedList.length > 0) {
          const cleanedSaved = savedList.filter((item) => item.id !== 'cert-additional-slot');
          const savedIds = new Set(cleanedSaved.map((item) => item.id));
          const missingDefaults = fallback.projectsByCategory[key].filter((d) => !savedIds.has(d.id));
          mergedProjects[key] = [...cleanedSaved, ...missingDefaults];
        }
      });
    }

    return {
      folderLinks: mergedFolders,
      projectsByCategory: mergedProjects,
      contact: { ...fallback.contact, ...(parsed.contact || {}) },
    };
  } catch {
    return fallback;
  }
}

function pickUrl(override?: string, base?: string): string {
  if (!isUnlinkedPlaceholder(override) && override) return override.trim();
  return base || '';
}

interface PortfolioLinksContextValue {
  state: StoredPortfolioState;
  uploadedPreviews: Record<string, UploadedFileEntry>;
  uploadedFiles: Record<string, UploadedFileEntry>;
  uploadedResume: UploadedFileEntry | null;
  updateFolderLink: (category: CategoryKey, url: string) => void;
  updateProjectItem: (category: CategoryKey, projectId: string, patch: Partial<EditableLinkProject>) => void;
  addProjectItem: (
    category: CategoryKey,
    item: Omit<EditableLinkProject, 'id'>
  ) => string;
  deleteProjectItem: (category: CategoryKey, projectId: string) => void;
  uploadProjectPreview: (projectId: string, file: File) => Promise<void>;
  uploadProjectFile: (projectId: string, file: File) => Promise<void>;
  removeProjectUpload: (projectId: string, kind: 'preview' | 'file') => Promise<void>;
  uploadResumeFile: (file: File) => Promise<void>;
  removeResumeFile: () => Promise<void>;
  updateContact: (patch: Partial<ContactOverrides>) => void;
  resetAllToDefaults: () => Promise<void>;
  heroPortraitUrl: string;
  aboutPortraitUrl: string;
  aiAutomation: typeof AI_AUTOMATION_DATA;
  certifications: CertificationItem[];
  graphicDesigns: GraphicDesignItem[];
  infographics: InfographicItem[];
  socialMediaCaseStudy: SocialMediaCaseStudy;
  websiteProjects: WebsiteProjectItem[];
  canvaProjects: CanvaProjectItem[];
  youtubeThumbnails: ThumbnailShowcaseItem[];
  instagramReelsCovers: ThumbnailShowcaseItem[];
  contact: ContactOverrides;
}

const PortfolioLinksContext = createContext<PortfolioLinksContextValue | null>(null);

export function PortfolioLinksProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoredPortfolioState>(() => loadState());
  const [uploadedPreviews, setUploadedPreviews] = useState<Record<string, UploadedFileEntry>>({});
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, UploadedFileEntry>>({});
  const [uploadedResume, setUploadedResume] = useState<UploadedFileEntry | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  // Hydrate persisted files from IndexedDB on mount
  useEffect(() => {
    let cancelled = false;
    const createdUrls: string[] = [];

    getAllFilesFromStore().then((records) => {
      if (cancelled) return;
      const nextPreviews: Record<string, UploadedFileEntry> = {};
      const nextFiles: Record<string, UploadedFileEntry> = {};
      let nextResume: UploadedFileEntry | null = null;

      records.forEach((rec) => {
        const objectUrl = URL.createObjectURL(rec.blob);
        createdUrls.push(objectUrl);
        const entry: UploadedFileEntry = {
          url: objectUrl,
          name: rec.name,
          type: rec.type,
        };

        if (rec.key === 'resume') {
          nextResume = entry;
        } else if (rec.key.startsWith('preview:')) {
          nextPreviews[rec.key.slice('preview:'.length)] = entry;
        } else if (rec.key.startsWith('file:')) {
          nextFiles[rec.key.slice('file:'.length)] = entry;
        }
      });

      setUploadedPreviews(nextPreviews);
      setUploadedFiles(nextFiles);
      setUploadedResume(nextResume);
    });

    return () => {
      cancelled = true;
      createdUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const updateFolderLink = (category: CategoryKey, url: string) => {
    setState((prev) => ({
      ...prev,
      folderLinks: {
        ...prev.folderLinks,
        [category]: url.trim() || 'PASTE_YOUR_GOOGLE_DRIVE_FOLDER_LINK_HERE',
      },
    }));
  };

  const updateProjectItem = (
    category: CategoryKey,
    projectId: string,
    patch: Partial<EditableLinkProject>
  ) => {
    setState((prev) => ({
      ...prev,
      projectsByCategory: {
        ...prev.projectsByCategory,
        [category]: prev.projectsByCategory[category].map((item) =>
          item.id === projectId ? { ...item, ...patch } : item
        ),
      },
    }));
  };

  const addProjectItem = (category: CategoryKey, item: Omit<EditableLinkProject, 'id'>): string => {
    const newId = `${category}-custom-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      projectsByCategory: {
        ...prev.projectsByCategory,
        [category]: [
          ...prev.projectsByCategory[category],
          {
            id: newId,
            title: item.title.trim() || 'Untitled Project',
            description: item.description.trim() || 'Portfolio project entry.',
            driveFileUrl: item.driveFileUrl?.trim() || 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
            previewImageUrl: item.previewImageUrl?.trim() || '',
            canvaUrl: item.canvaUrl?.trim() || '',
            liveWebsiteUrl: item.liveWebsiteUrl?.trim() || '',
          },
        ],
      },
    }));
    return newId;
  };

  const deleteProjectItem = (category: CategoryKey, projectId: string) => {
    setState((prev) => ({
      ...prev,
      projectsByCategory: {
        ...prev.projectsByCategory,
        [category]: prev.projectsByCategory[category].filter((item) => item.id !== projectId),
      },
    }));
    void deleteFileFromStore(`preview:${projectId}`);
    void deleteFileFromStore(`file:${projectId}`);
  };

  const uploadProjectPreview = async (projectId: string, file: File) => {
    const saved = await saveFileToStore(`preview:${projectId}`, file);
    const url = URL.createObjectURL(saved.blob);
    setUploadedPreviews((prev) => {
      if (prev[projectId]?.url) URL.revokeObjectURL(prev[projectId].url);
      return {
        ...prev,
        [projectId]: { url, name: saved.name, type: saved.type },
      };
    });
  };

  const uploadProjectFile = async (projectId: string, file: File) => {
    const saved = await saveFileToStore(`file:${projectId}`, file);
    const url = URL.createObjectURL(saved.blob);
    setUploadedFiles((prev) => {
      if (prev[projectId]?.url) URL.revokeObjectURL(prev[projectId].url);
      return {
        ...prev,
        [projectId]: { url, name: saved.name, type: saved.type },
      };
    });
    // If the uploaded file is an image and no preview is set yet, also use it as preview
    if (file.type.startsWith('image/')) {
      await uploadProjectPreview(projectId, file);
    }
  };

  const removeProjectUpload = async (projectId: string, kind: 'preview' | 'file') => {
    await deleteFileFromStore(`${kind}:${projectId}`);
    if (kind === 'preview') {
      setUploadedPreviews((prev) => {
        const next = { ...prev };
        if (next[projectId]?.url) URL.revokeObjectURL(next[projectId].url);
        delete next[projectId];
        return next;
      });
    } else {
      setUploadedFiles((prev) => {
        const next = { ...prev };
        if (next[projectId]?.url) URL.revokeObjectURL(next[projectId].url);
        delete next[projectId];
        return next;
      });
    }
  };

  const uploadResumeFile = async (file: File) => {
    const saved = await saveFileToStore('resume', file);
    const url = URL.createObjectURL(saved.blob);
    setUploadedResume((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return { url, name: saved.name, type: saved.type };
    });
  };

  const removeResumeFile = async () => {
    await deleteFileFromStore('resume');
    setUploadedResume((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return null;
    });
  };

  const updateContact = (patch: Partial<ContactOverrides>) => {
    setState((prev) => ({
      ...prev,
      contact: { ...prev.contact, ...patch },
    }));
  };

  const resetAllToDefaults = async () => {
    const fresh = buildInitialState();
    setState(fresh);
    setUploadedPreviews({});
    setUploadedFiles({});
    setUploadedResume(null);
    await clearAllFilesFromStore();
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const derived = useMemo(() => {
    const getMap = (cat: CategoryKey) => {
      const map = new Map<string, EditableLinkProject>();
      state.projectsByCategory[cat].forEach((p) => map.set(p.id, p));
      return map;
    };

    const resolvePreview = (id: string, overrideUrl?: string, fallbackUrl?: string) => {
      if (uploadedPreviews[id]?.url) return uploadedPreviews[id].url;
      return pickUrl(overrideUrl, fallbackUrl);
    };

    const resolveDriveOrFile = (id: string, overrideUrl?: string, fallbackUrl?: string) => {
      const chosen = pickUrl(overrideUrl, fallbackUrl);
      if (!isUnlinkedPlaceholder(chosen)) return chosen;
      if (uploadedFiles[id]?.url) return uploadedFiles[id].url;
      return chosen;
    };

    // 1. Photographs
    const photoMap = getMap('abhishekPhotographsPortfolio');
    const heroPortraitUrl = resolvePreview(
      'photo-hero-black-suit',
      photoMap.get('photo-hero-black-suit')?.previewImageUrl,
      PERSONAL_PROFILE.heroBlackSuitPortraitUrl
    );
    const aboutPortraitUrl = resolvePreview(
      'photo-about-secondary',
      photoMap.get('photo-about-secondary')?.previewImageUrl,
      PERSONAL_PROFILE.aboutSecondaryPortraitUrl
    );

    // 2. AI Automation
    const aiMap = getMap('aiAutomationSystem');
    const aiKnownIds = new Set(AI_AUTOMATION_DATA.projects.map((p) => p.id));
    const aiProjects: AutomationProject[] = AI_AUTOMATION_DATA.projects.map((p) => {
      const override = aiMap.get(p.id);
      return {
        ...p,
        title: override?.title || p.title,
        description: override?.description || p.description,
        screenshotUrl: resolvePreview(p.id, override?.previewImageUrl, p.screenshotUrl),
        driveLink: resolveDriveOrFile(p.id, override?.driveFileUrl, p.driveLink),
      };
    });
    state.projectsByCategory.aiAutomationSystem.forEach((extra) => {
      if (!aiKnownIds.has(extra.id)) {
        aiProjects.push({
          id: extra.id,
          title: extra.title,
          status: 'Completed',
          driveFolder: 'AI automation system',
          description: extra.description,
          objective: extra.description,
          contribution: 'Automation design and implementation.',
          toolsUsed: ['Make.com', 'Google Gemini', 'Google Sheets'],
          screenshotUrl: resolvePreview(extra.id, extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]'),
          driveLink: resolveDriveOrFile(extra.id, extra.driveFileUrl, 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'),
          highlights: [extra.description],
        });
      }
    });

    // 3. Certifications
    const certMap = getMap('certification');
    const certKnownIds = new Set(CERTIFICATIONS_DATA.map((c) => c.id));
    const certifications: CertificationItem[] = CERTIFICATIONS_DATA.map((c) => {
      const override = certMap.get(c.id);
      return {
        ...c,
        title: override?.title || c.title,
        programmeDetails: override?.description || c.programmeDetails,
        certificateImageUrl: resolvePreview(c.id, override?.previewImageUrl, c.certificateImageUrl),
        certificateLink: resolveDriveOrFile(c.id, override?.driveFileUrl, c.certificateLink),
      };
    });
    state.projectsByCategory.certification.forEach((extra) => {
      if (!certKnownIds.has(extra.id)) {
        certifications.push({
          id: extra.id,
          title: extra.title,
          issuer: 'Certification',
          programmeDetails: extra.description,
          completionDate: '[ADD COMPLETION DATE HERE]',
          certificateImageUrl: resolvePreview(extra.id, extra.previewImageUrl, '[ADD CERTIFICATE IMAGE HERE]'),
          certificateLink: resolveDriveOrFile(
            extra.id,
            extra.driveFileUrl,
            'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
          ),
          driveFolder: 'Certification',
        });
      }
    });

    // 4. Graphic Designs
    const gdMap = getMap('graphicDesignsForPortfolio');
    const gdKnownIds = new Set(GRAPHIC_DESIGNS_DATA.map((g) => g.id));
    const graphicDesigns: GraphicDesignItem[] = GRAPHIC_DESIGNS_DATA.map((g) => {
      const override = gdMap.get(g.id);
      return {
        ...g,
        title: override?.title || g.title,
        description: override?.description || g.description,
        imageUrl: resolvePreview(g.id, override?.previewImageUrl, g.imageUrl),
        links: {
          ...g.links,
          googleDrive: resolveDriveOrFile(g.id, override?.driveFileUrl, g.links.googleDrive),
          canva: pickUrl(override?.canvaUrl, g.links.canva),
        },
      };
    });
    state.projectsByCategory.graphicDesignsForPortfolio.forEach((extra) => {
      if (!gdKnownIds.has(extra.id)) {
        graphicDesigns.push({
          id: extra.id,
          title: extra.title,
          brandOrSubject: extra.title,
          category: 'Promotional Graphics',
          origin: 'Project / Client Work',
          status: 'Completed',
          description: extra.description,
          objective: extra.description,
          contribution: 'Graphic design and visual layout.',
          toolsUsed: ['Canva', 'Graphic Design'],
          imageUrl: resolvePreview(extra.id, extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]'),
          driveFolder: 'Graphic designs for portfolio',
          links: {
            googleDrive: resolveDriveOrFile(
              extra.id,
              extra.driveFileUrl,
              'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
            ),
            canva: extra.canvaUrl,
          },
          accentColor: '#3B82F6',
        });
      }
    });

    // 5. Infographics
    const infoMap = getMap('infographicsForPortfolio');
    const infoKnownIds = new Set(INFOGRAPHICS_DATA.map((i) => i.id));
    const infographics: InfographicItem[] = INFOGRAPHICS_DATA.map((i) => {
      const override = infoMap.get(i.id);
      const firstImg = resolvePreview(i.id, override?.previewImageUrl, i.images[0]);
      return {
        ...i,
        title: override?.title || i.title,
        description: override?.description || i.description,
        images: [firstImg, ...i.images.slice(1)],
        links: {
          ...i.links,
          googleDrive: resolveDriveOrFile(i.id, override?.driveFileUrl, i.links.googleDrive),
          canva: pickUrl(override?.canvaUrl, i.links.canva),
        },
      };
    });
    state.projectsByCategory.infographicsForPortfolio.forEach((extra) => {
      if (!infoKnownIds.has(extra.id)) {
        infographics.push({
          id: extra.id,
          title: extra.title,
          category: 'Educational Infographics',
          origin: 'Independent Concept',
          status: 'Completed',
          description: extra.description,
          objective: extra.description,
          contribution: 'Infographic design and visual communication.',
          toolsUsed: ['Canva', 'Infographic Design'],
          images: [resolvePreview(extra.id, extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]')],
          driveFolder: 'Infographics for portfolio',
          links: {
            googleDrive: resolveDriveOrFile(
              extra.id,
              extra.driveFileUrl,
              'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
            ),
            canva: extra.canvaUrl,
          },
        });
      }
    });

    // 6. Social Media Management
    const smmMap = getMap('socialMediaManagement');
    const smmKnownExIds = new Set(SOCIAL_MEDIA_CASE_STUDY.creativeExamples.map((e) => e.id));
    const smmKnownPerfIds = new Set(SOCIAL_MEDIA_CASE_STUDY.performanceScreenshots.map((p) => p.id));
    const creativeExamples = SOCIAL_MEDIA_CASE_STUDY.creativeExamples.map((ex) => {
      const override = smmMap.get(ex.id);
      return {
        ...ex,
        title: override?.title || ex.title,
        description: override?.description || ex.description,
        imageUrl: resolvePreview(ex.id, override?.previewImageUrl, ex.imageUrl),
        link: resolveDriveOrFile(ex.id, override?.driveFileUrl, ex.link),
      };
    });
    state.projectsByCategory.socialMediaManagement.forEach((extra) => {
      if (!smmKnownExIds.has(extra.id) && !smmKnownPerfIds.has(extra.id)) {
        creativeExamples.push({
          id: extra.id,
          title: extra.title,
          format: 'Instagram Post',
          description: extra.description,
          imageUrl: resolvePreview(extra.id, extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]'),
          link: resolveDriveOrFile(extra.id, extra.driveFileUrl, 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'),
        });
      }
    });
    const performanceScreenshots = SOCIAL_MEDIA_CASE_STUDY.performanceScreenshots.map((shot) => {
      const override = smmMap.get(shot.id);
      return {
        ...shot,
        caption: override?.title || shot.caption,
        imageUrl: resolvePreview(shot.id, override?.previewImageUrl, shot.imageUrl),
      };
    });
    const socialMediaCaseStudy: SocialMediaCaseStudy = {
      ...SOCIAL_MEDIA_CASE_STUDY,
      creativeExamples,
      performanceScreenshots,
      relevantLinks: {
        ...SOCIAL_MEDIA_CASE_STUDY.relevantLinks,
        googleDrive: pickUrl(
          state.folderLinks.socialMediaManagement,
          SOCIAL_MEDIA_CASE_STUDY.relevantLinks.googleDrive
        ),
        canva: pickUrl(smmMap.get('smm-ex-posts')?.canvaUrl, SOCIAL_MEDIA_CASE_STUDY.relevantLinks.canva),
      },
    };

    // 7. Website & Canva Links
    const webMap = getMap('websiteAndCanvaLinks');
    const knownWebIds = new Set(WEBSITE_PROJECTS_DATA.map((w) => w.id));
    const knownCanvaIds = new Set(CANVA_PROJECTS_DATA.map((c) => c.id));
    const websiteProjects: WebsiteProjectItem[] = WEBSITE_PROJECTS_DATA.map((w) => {
      const override = webMap.get(w.id);
      const resolvedFile = resolveDriveOrFile(w.id, override?.driveFileUrl, w.links.googleDrive);
      return {
        ...w,
        title: override?.title || w.title,
        overview: override?.description || w.overview,
        imageUrl: resolvePreview(w.id, override?.previewImageUrl, w.imageUrl),
        links: {
          ...w.links,
          liveWebsite: pickUrl(override?.liveWebsiteUrl, w.links.liveWebsite),
          googleDrive: resolvedFile,
          documentation: resolvedFile,
        },
      };
    });
    const canvaProjects: CanvaProjectItem[] = CANVA_PROJECTS_DATA.map((c) => {
      const override = webMap.get(c.id);
      return {
        ...c,
        title: override?.title || c.title,
        description: override?.description || c.description,
        previewImageUrl: resolvePreview(c.id, override?.previewImageUrl, c.previewImageUrl),
        canvaLink: pickUrl(override?.canvaUrl, c.canvaLink),
        driveLink: resolveDriveOrFile(c.id, override?.driveFileUrl, c.driveLink),
      };
    });
    state.projectsByCategory.websiteAndCanvaLinks.forEach((extra) => {
      if (!knownWebIds.has(extra.id) && !knownCanvaIds.has(extra.id)) {
        if (!isUnlinkedPlaceholder(extra.liveWebsiteUrl)) {
          websiteProjects.push({
            id: extra.id,
            title: extra.title,
            category: 'Website Development',
            status: 'Completed',
            objective: extra.description,
            overview: extra.description,
            contribution: 'Website design and development.',
            toolsUsed: ['Website Development'],
            imageUrl: resolvePreview(extra.id, extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]'),
            driveFolder: 'Website and Canva links',
            links: {
              liveWebsite: extra.liveWebsiteUrl,
              googleDrive: resolveDriveOrFile(
                extra.id,
                extra.driveFileUrl,
                'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
              ),
            },
          });
        } else {
          canvaProjects.push({
            id: extra.id,
            title: extra.title,
            category: 'Canva Design',
            description: extra.description,
            previewImageUrl: resolvePreview(extra.id, extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]'),
            canvaLink: extra.canvaUrl || 'PASTE_YOUR_CANVA_LINK_HERE',
            driveLink: resolveDriveOrFile(
              extra.id,
              extra.driveFileUrl,
              'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
            ),
          });
        }
      }
    });

    // 8. YouTube & Instagram Thumbnails
    const thumbMap = getMap('youtubeAndInstagramThumbnail');
    const knownYtIds = new Set(YOUTUBE_THUMBNAILS_DATA.map((t) => t.id));
    const knownIgIds = new Set(INSTAGRAM_REELS_COVERS_DATA.map((t) => t.id));
    const youtubeThumbnails: ThumbnailShowcaseItem[] = YOUTUBE_THUMBNAILS_DATA.map((t) => {
      const override = thumbMap.get(t.id);
      return {
        ...t,
        title: override?.title || t.title,
        compositionNote: override?.description || t.compositionNote,
        imageUrl: resolvePreview(t.id, override?.previewImageUrl, t.imageUrl),
        canvaLink: pickUrl(override?.canvaUrl, t.canvaLink),
        driveLink: resolveDriveOrFile(t.id, override?.driveFileUrl, t.driveLink),
      };
    });
    const instagramReelsCovers: ThumbnailShowcaseItem[] = INSTAGRAM_REELS_COVERS_DATA.map((t) => {
      const override = thumbMap.get(t.id);
      return {
        ...t,
        title: override?.title || t.title,
        compositionNote: override?.description || t.compositionNote,
        imageUrl: resolvePreview(t.id, override?.previewImageUrl, t.imageUrl),
        canvaLink: pickUrl(override?.canvaUrl, t.canvaLink),
        driveLink: resolveDriveOrFile(t.id, override?.driveFileUrl, t.driveLink),
      };
    });
    state.projectsByCategory.youtubeAndInstagramThumbnail.forEach((extra) => {
      if (!knownYtIds.has(extra.id) && !knownIgIds.has(extra.id)) {
        const isIg = /instagram|reels|9:16/i.test(extra.title + extra.description);
        if (isIg) {
          instagramReelsCovers.push({
            id: extra.id,
            platform: 'Instagram',
            niche: 'Digital Marketing',
            title: extra.title,
            visualHook: extra.description,
            compositionNote: extra.description,
            poseAndExpression: 'Independent 9:16 vertical cover design.',
            toolsUsed: ['Canva'],
            imageUrl: resolvePreview(extra.id, extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]'),
            canvaLink: extra.canvaUrl || 'PASTE_YOUR_CANVA_LINK_HERE',
            driveLink: resolveDriveOrFile(
              extra.id,
              extra.driveFileUrl,
              'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
            ),
            accentTone: '#3B82F6',
          });
        } else {
          youtubeThumbnails.push({
            id: extra.id,
            platform: 'YouTube',
            niche: 'Digital Marketing',
            title: extra.title,
            visualHook: extra.description,
            compositionNote: extra.description,
            poseAndExpression: '16:9 YouTube thumbnail design.',
            toolsUsed: ['Canva'],
            imageUrl: resolvePreview(extra.id, extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]'),
            canvaLink: extra.canvaUrl || 'PASTE_YOUR_CANVA_LINK_HERE',
            driveLink: resolveDriveOrFile(
              extra.id,
              extra.driveFileUrl,
              'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
            ),
            accentTone: '#3B82F6',
          });
        }
      }
    });

    return {
      heroPortraitUrl,
      aboutPortraitUrl,
      aiAutomation: {
        ...AI_AUTOMATION_DATA,
        folderLink: state.folderLinks.aiAutomationSystem,
        projects: aiProjects,
      },
      certifications,
      graphicDesigns,
      infographics,
      socialMediaCaseStudy,
      websiteProjects,
      canvaProjects,
      youtubeThumbnails,
      instagramReelsCovers,
    };
  }, [state, uploadedPreviews, uploadedFiles]);

  return (
    <PortfolioLinksContext.Provider
      value={{
        state,
        uploadedPreviews,
        uploadedFiles,
        uploadedResume,
        updateFolderLink,
        updateProjectItem,
        addProjectItem,
        deleteProjectItem,
        uploadProjectPreview,
        uploadProjectFile,
        removeProjectUpload,
        uploadResumeFile,
        removeResumeFile,
        updateContact,
        resetAllToDefaults,
        ...derived,
        contact: state.contact,
      }}
    >
      {children}
    </PortfolioLinksContext.Provider>
  );
}

export function usePortfolioLinks() {
  const ctx = useContext(PortfolioLinksContext);
  if (!ctx) {
    throw new Error('usePortfolioLinks must be used inside PortfolioLinksProvider');
  }
  return ctx;
}
