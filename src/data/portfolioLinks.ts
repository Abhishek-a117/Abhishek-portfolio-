/**
 * ============================================================================
 * EDIT YOUR GOOGLE DRIVE LINKS HERE
 * ============================================================================
 *
 * Welcome, Abhishek! You do NOT need to know coding to update this file.
 *
 * HOW TO PASTE YOUR LINKS:
 * 1. Open Google Drive and right-click the folder or file you want to share.
 * 2. Click "Share" -> under "General access", select "Anyone with the link" (Viewer).
 * 3. Click "Copy link".
 * 4. Replace "PASTE_YOUR_GOOGLE_DRIVE_FOLDER_LINK_HERE" (keep the quotes "")
 *    with the link you copied.
 * 5. Scroll down to add individual file links, preview images, Canva links,
 *    or live website links inside each of the 8 categories.
 *
 * IMPORTANT: Google Drive folder names alone do not automatically give a website
 * access to private files. Only the shareable links you paste below will open
 * when visitors click the buttons.
 * ============================================================================
 */

export const GOOGLE_DRIVE_FOLDER_LINKS = {
  // 1. Folder: "Abhishek photographs portfolio"
  // Paste the shareable link to your photographs folder below:
  abhishekPhotographsPortfolio: 'PASTE_YOUR_GOOGLE_DRIVE_FOLDER_LINK_HERE',

  // 2. Folder: "AI automation system"
  // Paste the shareable link to your AI automation folder below:
  aiAutomationSystem: 'PASTE_YOUR_GOOGLE_DRIVE_FOLDER_LINK_HERE',

  // 3. Folder: "Certification"
  // Paste the shareable link to your certificates folder below:
  certification: 'PASTE_YOUR_GOOGLE_DRIVE_FOLDER_LINK_HERE',

  // 4. Folder: "Graphic designs for portfolio"
  // Paste the shareable link to your graphic designs folder below:
  graphicDesignsForPortfolio: 'PASTE_YOUR_GOOGLE_DRIVE_FOLDER_LINK_HERE',

  // 5. Folder: "Infographics for portfolio"
  // Paste the shareable link to your infographics folder below:
  infographicsForPortfolio: 'PASTE_YOUR_GOOGLE_DRIVE_FOLDER_LINK_HERE',

  // 6. Folder: "Social media management"
  // Paste the shareable link to your social media management folder below:
  socialMediaManagement: 'PASTE_YOUR_GOOGLE_DRIVE_FOLDER_LINK_HERE',

  // 7. Folder: "Website and Canva links"
  // Paste the shareable link to your website & Canva documentation folder below:
  websiteAndCanvaLinks: 'PASTE_YOUR_GOOGLE_DRIVE_FOLDER_LINK_HERE',

  // 8. Folder: "YouTube and Instagram thumbnail"
  // Paste the shareable link to your thumbnails & Reels covers folder below:
  youtubeAndInstagramThumbnail: 'PASTE_YOUR_GOOGLE_DRIVE_FOLDER_LINK_HERE',
};

/**
 * ============================================================================
 * INDIVIDUAL PROJECT & FILE LINKS BY CATEGORY
 * ============================================================================
 * You can add as many projects as you want inside any `projects: [ ... ]` list.
 * To add another item, copy one `{ ... },` block, paste it below, and change
 * the `id`, `title`, `description`, and URLs.
 * ============================================================================
 */

export interface EditableLinkProject {
  id: string;
  title: string;
  description: string;
  driveFileUrl: string;
  previewImageUrl?: string;
  canvaUrl?: string;
  liveWebsiteUrl?: string;
}

export interface EditableCategoryLinks {
  categoryKey: keyof typeof GOOGLE_DRIVE_FOLDER_LINKS;
  folderName: string;
  folderUrl: string;
  projects: EditableLinkProject[];
}

export const PORTFOLIO_CATEGORY_LINKS: Record<
  keyof typeof GOOGLE_DRIVE_FOLDER_LINKS,
  EditableCategoryLinks
> = {
  // --------------------------------------------------------------------------
  // 1. ABHISHEK PHOTOGRAPHS PORTFOLIO
  // --------------------------------------------------------------------------
  abhishekPhotographsPortfolio: {
    categoryKey: 'abhishekPhotographsPortfolio',
    folderName: 'Abhishek photographs portfolio',
    folderUrl: GOOGLE_DRIVE_FOLDER_LINKS.abhishekPhotographsPortfolio,
    projects: [
      {
        id: 'photo-hero-black-suit',
        title: 'Main Black-Suit Professional Portrait',
        description: 'Primary hero photograph preserving real identity and studio framing.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
      },
      {
        id: 'photo-about-secondary',
        title: 'Secondary Professional Portrait (About Me)',
        description: 'Supporting portrait photograph used in the About Me section.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 2. AI AUTOMATION SYSTEM
  // --------------------------------------------------------------------------
  aiAutomationSystem: {
    categoryKey: 'aiAutomationSystem',
    folderName: 'AI automation system',
    folderUrl: GOOGLE_DRIVE_FOLDER_LINKS.aiAutomationSystem,
    projects: [
      {
        id: 'ai-social-content-pipeline',
        title: 'Social Media Content Automation Pipeline',
        description:
          'Make.com + Google Sheets + Google Gemini workflow generating captions, hashtags, scripts, and CTAs.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
      },
      {
        id: 'ai-quality-optimisation-experiment',
        title: 'Content Quality & Prompt Optimisation Workflow',
        description:
          'Experimental multi-pass Gemini prompt refinement and platform adaptation workflow.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 3. CERTIFICATION
  // --------------------------------------------------------------------------
  certification: {
    categoryKey: 'certification',
    folderName: 'Certification',
    folderUrl: GOOGLE_DRIVE_FOLDER_LINKS.certification,
    projects: [
      {
        id: 'cert-google-digital-marketing',
        title: 'Google Digital Marketing and E-commerce Certificate',
        description: 'Google certificate covering digital marketing, social engagement, and e-commerce.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
      },
      {
        id: 'cert-google-ai-professional',
        title: 'Google AI Professional Certificate',
        description: 'Google certificate covering practical generative AI and prompt workflows.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
      },
      {
        id: 'cert-digipivot-india',
        title: 'DigiPivot India Programme',
        description: 'Google India, powered by Accenture, with Learn Vintage as academic partner.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 4. GRAPHIC DESIGNS FOR PORTFOLIO
  // --------------------------------------------------------------------------
  graphicDesignsForPortfolio: {
    categoryKey: 'graphicDesignsForPortfolio',
    folderName: 'Graphic designs for portfolio',
    folderUrl: GOOGLE_DRIVE_FOLDER_LINKS.graphicDesignsForPortfolio,
    projects: [
      {
        id: 'gd-karnesh-cafe',
        title: 'Karnesh Cafe — Promotional & Menu Visuals',
        description: 'Promotional social media creatives and hospitality graphics for Karnesh Cafe.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'gd-adory-creatives',
        title: 'Adory Creatives — Brand & Social Visuals',
        description: 'Creative brand and social media visual designs for Adory Creatives.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'gd-eurokids-school',
        title: 'EuroKids & School Communication Graphics',
        description: 'School announcement, admissions, and parent-friendly social creatives.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'gd-cad-cam-designs',
        title: 'CAD and CAM Computer Center — Course & Social Creatives',
        description: 'Course promotion and technical training graphics for CAD and CAM Computer Center.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'gd-independent-branding',
        title: 'Minimalist Luxury Branding & Promotional Series',
        description: 'Independent branding concept exploring clean typography and monochrome visual restraint.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'gd-original-promotional',
        title: 'Original Promotional & Event Poster Concepts',
        description: 'Independent poster and digital banner layouts.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 5. INFOGRAPHICS FOR PORTFOLIO
  // --------------------------------------------------------------------------
  infographicsForPortfolio: {
    categoryKey: 'infographicsForPortfolio',
    folderName: 'Infographics for portfolio',
    folderUrl: GOOGLE_DRIVE_FOLDER_LINKS.infographicsForPortfolio,
    projects: [
      {
        id: 'info-digital-marketing',
        title: 'Digital Marketing Frameworks & Funnel Storytelling',
        description: 'Multi-slide digital marketing infographic designs.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'info-educational-carousel',
        title: 'Educational Carousel Designs for Social Feeds',
        description: 'Swipeable educational carousel slides.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'info-educational-visuals',
        title: 'Educational & Informational Visual Explainers',
        description: 'Single-frame visual explainer graphics.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'info-data-visualisation',
        title: 'Structured Data Visualisation & Comparison Layouts',
        description: 'Clean visual comparison and chart-based storytelling.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. SOCIAL MEDIA MANAGEMENT
  // --------------------------------------------------------------------------
  socialMediaManagement: {
    categoryKey: 'socialMediaManagement',
    folderName: 'Social media management',
    folderUrl: GOOGLE_DRIVE_FOLDER_LINKS.socialMediaManagement,
    projects: [
      {
        id: 'smm-ex-posts',
        title: 'CAD & CAM — Instagram Course & Promotional Posts',
        description: 'Static Instagram post creatives for CAD and CAM Computer Center.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'smm-ex-reels',
        title: 'CAD & CAM — Reels & Short-Form Video Visuals',
        description: 'Reels and short-form video examples.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'smm-ex-planning',
        title: 'CAD & CAM — Content Planning & Calendar Sheet',
        description: 'Google Sheets content planning and publishing tracker.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
      },
      {
        id: 'smm-perf-1',
        title: 'CAD & CAM — Available Insights Screenshot 1',
        description: 'Account performance screenshot from Google Drive.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
      },
      {
        id: 'smm-perf-2',
        title: 'CAD & CAM — Available Insights Screenshot 2',
        description: 'Additional performance screenshot from Google Drive.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 7. WEBSITE AND CANVA LINKS
  // --------------------------------------------------------------------------
  websiteAndCanvaLinks: {
    categoryKey: 'websiteAndCanvaLinks',
    folderName: 'Website and Canva links',
    folderUrl: GOOGLE_DRIVE_FOLDER_LINKS.websiteAndCanvaLinks,
    projects: [
      {
        id: 'web-cad-cam',
        title: 'CAD and CAM Computer Center Website',
        description: 'Responsive educational institute website and documentation.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        liveWebsiteUrl: 'PASTE_YOUR_LIVE_WEBSITE_LINK_HERE',
      },
      {
        id: 'web-adory-creatives',
        title: 'Adory Creatives Website',
        description: 'Creative brand showcase website and documentation.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        liveWebsiteUrl: 'PASTE_YOUR_LIVE_WEBSITE_LINK_HERE',
      },
      {
        id: 'web-eurokids-attendance',
        title: 'EuroKids Franchise School Attendance Project',
        description: 'School attendance web application project and documentation.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        liveWebsiteUrl: 'PASTE_YOUR_LIVE_WEBSITE_LINK_HERE',
      },
      {
        id: 'canva-proj-1',
        title: 'Brand & Social Media Design Kit',
        description: 'Editable Canva templates for brand and social posts.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'canva-proj-2',
        title: 'Educational Carousel & Infographic Deck',
        description: 'Multi-slide Canva presentation and carousel deck.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'canva-proj-3',
        title: 'YouTube & Reels Thumbnail Templates',
        description: 'Separate 16:9 YouTube and 9:16 Reels Canva templates.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. YOUTUBE AND INSTAGRAM THUMBNAIL
  // --------------------------------------------------------------------------
  youtubeAndInstagramThumbnail: {
    categoryKey: 'youtubeAndInstagramThumbnail',
    folderName: 'YouTube and Instagram thumbnail',
    folderUrl: GOOGLE_DRIVE_FOLDER_LINKS.youtubeAndInstagramThumbnail,
    projects: [
      {
        id: 'yt-fitness',
        title: 'YouTube Thumbnail (16:9) — Fitness Niche',
        description: 'Horizontal 16:9 fitness thumbnail design.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'yt-technology',
        title: 'YouTube Thumbnail (16:9) — Technology Niche',
        description: 'Horizontal 16:9 technology thumbnail design.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'yt-education',
        title: 'YouTube Thumbnail (16:9) — Education Niche',
        description: 'Horizontal 16:9 education thumbnail design.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'yt-digital-marketing',
        title: 'YouTube Thumbnail (16:9) — Digital Marketing Niche',
        description: 'Horizontal 16:9 digital marketing thumbnail design.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'ig-fitness',
        title: 'Instagram Reels Cover (9:16) — Fitness Niche',
        description: 'Independent 9:16 vertical Reels cover for Fitness.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'ig-technology',
        title: 'Instagram Reels Cover (9:16) — Technology Niche',
        description: 'Independent 9:16 vertical Reels cover for Technology.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'ig-education',
        title: 'Instagram Reels Cover (9:16) — Education Niche',
        description: 'Independent 9:16 vertical Reels cover for Education.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
      {
        id: 'ig-digital-marketing',
        title: 'Instagram Reels Cover (9:16) — Digital Marketing Niche',
        description: 'Independent 9:16 vertical Reels cover for Digital Marketing.',
        driveFileUrl: 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
        previewImageUrl: 'PASTE_YOUR_PREVIEW_IMAGE_URL_HERE',
        canvaUrl: 'PASTE_YOUR_CANVA_LINK_HERE',
      },
    ],
  },
};

/**
 * Helper: Returns true if a URL still contains a placeholder or is empty.
 */
export function isUnlinkedPlaceholder(value?: string): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('PASTE_YOUR_')) return true;
  if (trimmed.startsWith('[ADD') && trimmed.endsWith(']')) return true;
  return false;
}

/**
 * Helper: Finds an individual project entry by ID from any category.
 */
export function getProjectLinkById(
  categoryKey: keyof typeof GOOGLE_DRIVE_FOLDER_LINKS,
  projectId: string
): EditableLinkProject | undefined {
  return PORTFOLIO_CATEGORY_LINKS[categoryKey].projects.find((p) => p.id === projectId);
}
