/**
 * ============================================================================
 * ABHISHEK YADAV — CENTRAL PORTFOLIO CONTENT CONFIGURATION
 * ============================================================================
 *
 * Welcome! This is the single file where you can edit all text, images,
 * certificates, Google Drive links, Canva links, website URLs, and contact info.
 *
 * HOW TO EDIT WITHOUT CODING:
 * 1. Replace any placeholder text like "[ADD PROJECT IMAGE HERE]" with a direct
 *    public image URL (for example, "/images/my-photo.jpg" if you put a file
 *    inside the `public/images/` folder, or a hosted image URL).
 * 2. Replace "[ADD GOOGLE DRIVE LINK HERE]", "[ADD CANVA LINK HERE]", or
 *    "[ADD LIVE WEBSITE LINK HERE]" with your shareable URLs inside quotes "".
 * 3. To add a new project, copy an existing `{ ... },` block inside the list,
 *    paste it right below, give it a unique `id`, and update the text and links.
 * 4. Save the file — the website updates automatically.
 * ============================================================================
 */

import {
  getProjectLinkById,
  GOOGLE_DRIVE_FOLDER_LINKS,
  isUnlinkedPlaceholder,
  PORTFOLIO_CATEGORY_LINKS,
} from './portfolioLinks';

export type WorkOrigin = 'Project / Client Work' | 'Independent Concept' | 'Personal Experiment';
export type ProjectStatus = 'Completed' | 'Experiment' | 'In Progress';

export interface ExternalLinks {
  googleDrive?: string;
  canva?: string;
  liveWebsite?: string;
  documentation?: string;
  instagram?: string;
}

export interface AutomationStage {
  stepNumber: string;
  title: string;
  tool: string;
  summary: string;
  details: string;
  implemented: boolean;
}

export interface AutomationProject {
  id: string;
  title: string;
  status: ProjectStatus;
  driveFolder: string;
  description: string;
  objective: string;
  contribution: string;
  toolsUsed: string[];
  screenshotUrl: string;
  driveLink: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  programmeDetails: string;
  completionDate: string;
  certificateImageUrl: string;
  certificateLink: string;
  driveFolder: string;
}

export interface GraphicDesignItem {
  id: string;
  title: string;
  brandOrSubject: string;
  category: 'Promotional Graphics' | 'Social Media Creatives' | 'Branding Concepts' | 'Other Original Designs';
  origin: WorkOrigin;
  status: ProjectStatus;
  description: string;
  objective: string;
  contribution: string;
  toolsUsed: string[];
  imageUrl: string;
  driveFolder: string;
  links: ExternalLinks;
  accentColor?: string;
}

export interface InfographicItem {
  id: string;
  title: string;
  category:
    | 'Educational Infographics'
    | 'Digital Marketing Infographics'
    | 'Educational Carousel Designs'
    | 'Data Visualisation';
  origin: WorkOrigin;
  status: ProjectStatus;
  description: string;
  objective: string;
  contribution: string;
  toolsUsed: string[];
  images: string[];
  driveFolder: string;
  links: ExternalLinks;
}

export interface SocialMediaCaseStudy {
  id: string;
  clientName: string;
  driveFolder: string;
  status: ProjectStatus;
  overview: string;
  objectives: string[];
  myContribution: string[];
  toolsUsed: string[];
  creativeExamples: {
    id: string;
    title: string;
    format: 'Instagram Post' | 'Reels / Video Example' | 'Content Planning';
    description: string;
    imageUrl: string;
    link?: string;
  }[];
  performanceScreenshots: {
    id: string;
    caption: string;
    imageUrl: string;
  }[];
  availableResultsNote: string;
  relevantLinks: ExternalLinks;
}

export interface WebsiteProjectItem {
  id: string;
  title: string;
  category: string;
  status: ProjectStatus;
  objective: string;
  overview: string;
  contribution: string;
  toolsUsed: string[];
  imageUrl: string;
  driveFolder: string;
  links: ExternalLinks;
}

export interface CanvaProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  previewImageUrl: string;
  canvaLink: string;
  driveLink?: string;
}

export interface ThumbnailShowcaseItem {
  id: string;
  platform: 'YouTube' | 'Instagram';
  niche: 'Fitness' | 'Technology' | 'Education' | 'Digital Marketing';
  title: string;
  visualHook: string;
  compositionNote: string;
  poseAndExpression: string;
  toolsUsed: string[];
  imageUrl: string;
  canvaLink: string;
  driveLink: string;
  accentTone: string;
}

/**
 * Helper to check whether a field still contains a placeholder.
 */
export function isPlaceholderValue(value?: string): boolean {
  return isUnlinkedPlaceholder(value);
}

/**
 * Helper: Returns the first non-placeholder URL between two sources.
 */
export function resolveUrl(preferred?: string, fallback?: string): string {
  if (!isUnlinkedPlaceholder(preferred) && preferred) return preferred;
  return fallback || '';
}

/**
 * ============================================================================
 * 1. PERSONAL IDENTITY, PHOTOGRAPHS & CONTACT DETAILS
 * ============================================================================
 */
export const PERSONAL_PROFILE = {
  fullName: 'Abhishek Yadav',
  monogram: 'AY',
  heroHeading: "Hi, I'm Abhishek Yadav.",
  professionalHeadline: 'Digital Marketing | Creative Design | AI & Automation',
  heroIntroduction:
    'I combine creativity, digital marketing and emerging AI tools to build meaningful digital experiences. My work explores social media management, creative design, website development and intelligent automation.',

  // SECTION A — Google Drive folder: "Abhishek photographs portfolio"
  // Edit folder & portrait links in src/data/portfolioLinks.ts (or right here).
  photographsFolderName: 'Abhishek photographs portfolio',
  photographsFolderLink: GOOGLE_DRIVE_FOLDER_LINKS.abhishekPhotographsPortfolio,
  heroBlackSuitPortraitUrl: resolveUrl(
    getProjectLinkById('abhishekPhotographsPortfolio', 'photo-hero-black-suit')?.previewImageUrl,
    '[ADD PROJECT IMAGE HERE]'
  ),
  aboutSecondaryPortraitUrl: resolveUrl(
    getProjectLinkById('abhishekPhotographsPortfolio', 'photo-about-secondary')?.previewImageUrl,
    '[ADD PROJECT IMAGE HERE]'
  ),

  // Ambient studio assets (generated non-person 3D visuals)
  studioAssets: {
    obsidianPrism: '/src/assets/images/studio_3d_obsidian_prism_1796661349312.jpg',
    automationVisual: '/src/assets/images/ai_automation_workflow_visual_1796661351282.jpg',
    graphicStudioFlatlay: '/src/assets/images/graphic_design_showcase_art_1796661349964.jpg',
    infographicStudioSpread: '/src/assets/images/infographic_carousel_visual_1796661350424.jpg',
    webDevStudioRender: '/src/assets/images/web_dev_mockup_studio_1796661352063.jpg',
  },

  // Education & Programme Affiliation
  education: {
    degree: 'Bachelor of Business Administration (BBA)',
    university: 'Chaudhary Charan Singh University, Meerut, India',
  },
  programmeAffiliation: {
    name: 'DigiPivot India',
    details: 'Associated with Google India and powered by Accenture, with Learn Vintage as the academic partner.',
  },

  // About Me Narrative
  aboutParagraphs: [
    'I am a BBA graduate from Chaudhary Charan Singh University, Meerut, with a strong interest in digital marketing, creative design and AI-powered technologies.',
    'I enjoy exploring how creativity, technology and marketing work together to build engaging digital experiences. Through practical projects and independent experiments, I have worked with social media content, graphic design, website development and automation workflows.',
    'I continuously explore new tools, develop my skills and turn ideas into practical digital projects.',
  ],

  professionalInterests: [
    'Digital Marketing',
    'Social Media Management',
    'Graphic Design',
    'Infographic Design',
    'Content Creation',
    'YouTube Thumbnail Design',
    'Instagram Reels Cover Design',
    'Website Development',
    'AI Tools and Automation',
    'Prompt Engineering',
    'Creative Strategy',
  ],

  // Contact & Resume Links — Update these with your actual details
  contact: {
    email: '[ADD EMAIL ADDRESS HERE]',
    linkedinUrl: '[ADD LINKEDIN PROFILE HERE]',
    whatsappUrl: '[ADD WHATSAPP LINK HERE]',
    resumeDownloadUrl: '[ADD RESUME LINK HERE]',
    location: 'Meerut, Uttar Pradesh, India',
  },
};

/**
 * ============================================================================
 * 2. SKILLS & TOOLS (No fake proficiency percentages)
 * ============================================================================
 */
export const SKILLS_AND_TOOLS = {
  skills: [
    {
      name: 'Social Media Management',
      focus: 'Content calendars, post execution, visual consistency, and brand presence.',
    },
    {
      name: 'Digital Marketing',
      focus: 'Campaign thinking, audience messaging, and digital channel foundations.',
    },
    {
      name: 'Content Planning',
      focus: 'Structured topic pipelines, format selection, and publishing rhythms.',
    },
    {
      name: 'Content Creation',
      focus: 'Short-form hooks, captions, educational carousels, and visual storytelling.',
    },
    {
      name: 'Graphic Design',
      focus: 'Promotional creatives, social media layouts, and brand identity exploration.',
    },
    {
      name: 'Infographic Design',
      focus: 'Turning dense concepts into scannable, structured visual explanations.',
    },
    {
      name: 'Thumbnail Design',
      focus: 'High-contrast 16:9 YouTube hooks and independent 9:16 Reels covers.',
    },
    {
      name: 'Website Development',
      focus: 'Responsive portfolio, business, and practical web project builds.',
    },
    {
      name: 'AI Automation',
      focus: 'Connecting Google Sheets, Gemini AI, and Make.com for repeatable workflows.',
    },
    {
      name: 'Prompt Engineering',
      focus: 'Structured instructions for reliable captions, scripts, and content outputs.',
    },
    {
      name: 'Creative Strategy',
      focus: 'Aligning design direction and messaging with clear communication goals.',
    },
    {
      name: 'Visual Communication',
      focus: 'Hierarchy, typography, colour restraint, and purposeful layout pacing.',
    },
  ],
  tools: [
    { name: 'Canva', role: 'Graphic design, carousels, thumbnails & social templates' },
    { name: 'ChatGPT', role: 'Ideation, copy drafting & structured prompt exploration' },
    { name: 'Google Gemini', role: 'Automated content generation, captions & script workflows' },
    { name: 'Google AI Studio', role: 'Prompt testing, model workflows & web prototyping' },
    { name: 'Lovable AI', role: 'Rapid web interface prototyping & project builds' },
    { name: 'Make.com', role: 'No-code automation scenarios connecting Sheets & AI' },
    { name: 'Google Sheets', role: 'Content topic queues, structured outputs & review logs' },
    { name: 'Google Drive', role: 'Central asset library & project documentation archive' },
  ],
};

/**
 * ============================================================================
 * 3. SECTION B — AI AUTOMATION SYSTEM
 * Google Drive folder: "AI automation system"
 * ============================================================================
 */
export const AI_AUTOMATION_DATA = {
  driveFolder: 'AI automation system',
  folderLink: GOOGLE_DRIVE_FOLDER_LINKS.aiAutomationSystem,
  workflowStages: [
    {
      stepNumber: '01',
      title: 'Content Topic',
      tool: 'Content Strategy',
      summary: 'A campaign theme, target audience angle, or educational topic is defined.',
      details:
        'Each row begins with a structured topic brief, target platform, and tone instruction so the automation receives clear creative context rather than vague prompts.',
      implemented: true,
    },
    {
      stepNumber: '02',
      title: 'Google Sheets',
      tool: 'Google Sheets',
      summary: 'Topics are logged into a central tracking spreadsheet as workflow triggers.',
      details:
        'Google Sheets acts as the structured source of truth—storing raw topics, target platforms, status flags, and empty columns waiting for generated outputs.',
      implemented: true,
    },
    {
      stepNumber: '03',
      title: 'Gemini AI',
      tool: 'Google Gemini + Make.com',
      summary: 'Make.com watches new rows and sends structured prompts to Google Gemini.',
      details:
        'Using tailored prompt engineering templates, Gemini transforms each topic into a structured caption, relevant hashtags, content script, and clear call to action.',
      implemented: true,
    },
    {
      stepNumber: '04',
      title: 'Generated Content',
      tool: 'Prompt Engineering',
      summary: 'Outputs are parsed into clean captions, scripts, hashtags, and CTAs.',
      details:
        'Make.com maps the structured Gemini response into separate fields—keeping the script, post copy, CTA, and hashtag block clean and ready for editorial inspection.',
      implemented: true,
    },
    {
      stepNumber: '05',
      title: 'Quality Review',
      tool: 'Human Editorial Check',
      summary: 'Generated copy is reviewed for brand voice, clarity, and accuracy.',
      details:
        'Before anything is published, I review the AI-generated draft for factual precision, tone alignment, and clarity—combining automation speed with human judgement.',
      implemented: true,
    },
    {
      stepNumber: '06',
      title: 'Updated Spreadsheet',
      tool: 'Google Sheets + Make.com',
      summary: 'Approved outputs and status updates are written back into Google Sheets.',
      details:
        'The scenario writes the generated caption, hashtags, script, and CTA back into the exact row and marks the entry ready for design or scheduling.',
      implemented: true,
    },
  ] as AutomationStage[],
  projects: [
    {
      id: 'ai-social-content-pipeline',
      title: 'Social Media Content Automation Pipeline',
      status: 'Completed',
      driveFolder: 'AI automation system',
      description:
        'End-to-end Make.com scenario connecting Google Sheets and Google Gemini to transform raw content topics into structured social captions, hashtag sets, short-form scripts, and calls to action.',
      objective:
        'Reduce repetitive first-draft writing time while maintaining structured, reviewable social media planning inside Google Sheets.',
      contribution:
        'Designed the spreadsheet schema, built the Make.com automation scenario, crafted the Gemini prompt templates, and tested output formatting across multiple topic types.',
      toolsUsed: ['Make.com', 'Google Gemini', 'Google Sheets', 'Prompt Engineering'],
      screenshotUrl: resolveUrl(
        getProjectLinkById('aiAutomationSystem', 'ai-social-content-pipeline')?.previewImageUrl,
        '[ADD PROJECT IMAGE HERE]'
      ),
      driveLink: resolveUrl(
        getProjectLinkById('aiAutomationSystem', 'ai-social-content-pipeline')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      highlights: [
        'Automated caption and call-to-action generation per topic row',
        'Topic-aligned hashtag generation',
        'Short-form content script drafting',
        'Automated write-back to Google Sheets for manual review',
      ],
    },
    {
      id: 'ai-quality-optimisation-experiment',
      title: 'Content Quality & Prompt Optimisation Workflow',
      status: 'Experiment',
      driveFolder: 'AI automation system',
      description:
        'Ongoing experimental workflow testing multi-pass Gemini prompts to refine clarity, remove generic phrasing, and adapt a single topic across Instagram and YouTube formats.',
      objective:
        'Explore automated self-critique prompts and format adaptation rules before human editorial sign-off.',
      contribution:
        'Experimenting with secondary evaluation prompts, structured tone guardrails, and output consistency checks.',
      toolsUsed: ['Google AI Studio', 'Google Gemini', 'Make.com', 'Google Sheets'],
      screenshotUrl: resolveUrl(
        getProjectLinkById('aiAutomationSystem', 'ai-quality-optimisation-experiment')?.previewImageUrl,
        '[ADD PROJECT IMAGE HERE]'
      ),
      driveLink: resolveUrl(
        getProjectLinkById('aiAutomationSystem', 'ai-quality-optimisation-experiment')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      highlights: [
        'Iterative prompt refinement inside Google AI Studio',
        'Platform-specific tone adaptation experiments',
        'Marked clearly as an active experiment and learning build',
      ],
    },
  ] as AutomationProject[],
};

/**
 * ============================================================================
 * 4. SECTION C — CERTIFICATIONS
 * Google Drive folder: "Certification"
 * Note: Never invent certificate numbers or completion dates. Edit below.
 * ============================================================================
 */
export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'cert-google-digital-marketing',
    title: 'Google Digital Marketing and E-commerce Certificate',
    issuer: 'Google',
    programmeDetails:
      'Foundational training covering digital marketing strategy, social media engagement, email marketing, analytics basics, and e-commerce customer journeys.',
    completionDate: '[ADD COMPLETION DATE HERE]',
    certificateImageUrl: resolveUrl(
      getProjectLinkById('certification', 'cert-google-digital-marketing')?.previewImageUrl,
      '[ADD CERTIFICATE IMAGE HERE]'
    ),
    certificateLink: resolveUrl(
      getProjectLinkById('certification', 'cert-google-digital-marketing')?.driveFileUrl,
      'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
    ),
    driveFolder: 'Certification',
  },
  {
    id: 'cert-google-ai-professional',
    title: 'Google AI Professional Certificate',
    issuer: 'Google',
    programmeDetails:
      'Practical grounding in generative AI concepts, effective prompt writing, responsible AI usage, and applying AI tools to everyday creative and productivity workflows.',
    completionDate: '[ADD COMPLETION DATE HERE]',
    certificateImageUrl: resolveUrl(
      getProjectLinkById('certification', 'cert-google-ai-professional')?.previewImageUrl,
      '[ADD CERTIFICATE IMAGE HERE]'
    ),
    certificateLink: resolveUrl(
      getProjectLinkById('certification', 'cert-google-ai-professional')?.driveFileUrl,
      'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
    ),
    driveFolder: 'Certification',
  },
  {
    id: 'cert-digipivot-india',
    title: 'DigiPivot India Programme',
    issuer: 'Google India · Powered by Accenture · Learn Vintage (Academic Partner)',
    programmeDetails:
      'Digital marketing and career readiness programme delivered through DigiPivot India, associated with Google India, powered by Accenture, with Learn Vintage as the academic partner.',
    completionDate: '[ADD COMPLETION DATE HERE]',
    certificateImageUrl: resolveUrl(
      getProjectLinkById('certification', 'cert-digipivot-india')?.previewImageUrl,
      '[ADD CERTIFICATE IMAGE HERE]'
    ),
    certificateLink: resolveUrl(
      getProjectLinkById('certification', 'cert-digipivot-india')?.driveFileUrl,
      'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
    ),
    driveFolder: 'Certification',
  },
];

/**
 * ============================================================================
 * 5. SECTION D — GRAPHIC DESIGNS FOR PORTFOLIO
 * Google Drive folder: "Graphic designs for portfolio"
 * ============================================================================
 */
export const GRAPHIC_DESIGNS_DATA: GraphicDesignItem[] = [
  {
    id: 'gd-karnesh-cafe',
    title: 'Karnesh Cafe — Promotional & Menu Visuals',
    brandOrSubject: 'Karnesh Cafe',
    category: 'Promotional Graphics',
    origin: 'Project / Client Work',
    status: 'Completed',
    description:
      'Promotional social media creatives and hospitality-focused graphic layouts created to highlight offerings with warm visual hierarchy and clean typography.',
    objective: 'Present cafe promotions and brand personality clearly across social feeds.',
    contribution: 'Layout composition, typography pairing, visual hierarchy, and final social-ready exports.',
    toolsUsed: ['Canva', 'Creative Strategy'],
    imageUrl: resolveUrl(
      getProjectLinkById('graphicDesignsForPortfolio', 'gd-karnesh-cafe')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    driveFolder: 'Graphic designs for portfolio',
    links: {
      googleDrive: resolveUrl(
        getProjectLinkById('graphicDesignsForPortfolio', 'gd-karnesh-cafe')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      canva: resolveUrl(
        getProjectLinkById('graphicDesignsForPortfolio', 'gd-karnesh-cafe')?.canvaUrl,
        'PASTE_YOUR_CANVA_LINK_HERE'
      ),
    },
    accentColor: '#D97706',
  },
  {
    id: 'gd-adory-creatives',
    title: 'Adory Creatives — Brand & Social Visuals',
    brandOrSubject: 'Adory Creatives',
    category: 'Branding Concepts',
    origin: 'Project / Client Work',
    status: 'Completed',
    description:
      'Creative agency visual assets and brand identity graphics designed to communicate clarity, visual polish, and modern digital storytelling.',
    objective: 'Build cohesive brand presentation visuals suited for a creative services identity.',
    contribution: 'Graphic design direction, social post layouts, and visual identity exploration.',
    toolsUsed: ['Canva', 'Visual Communication'],
    imageUrl: resolveUrl(
      getProjectLinkById('graphicDesignsForPortfolio', 'gd-adory-creatives')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    driveFolder: 'Graphic designs for portfolio',
    links: {
      googleDrive: resolveUrl(
        getProjectLinkById('graphicDesignsForPortfolio', 'gd-adory-creatives')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      canva: resolveUrl(
        getProjectLinkById('graphicDesignsForPortfolio', 'gd-adory-creatives')?.canvaUrl,
        'PASTE_YOUR_CANVA_LINK_HERE'
      ),
    },
    accentColor: '#3B82F6',
  },
  {
    id: 'gd-eurokids-school',
    title: 'EuroKids & School Communication Graphics',
    brandOrSubject: 'EuroKids / School Designs',
    category: 'Social Media Creatives',
    origin: 'Project / Client Work',
    status: 'Completed',
    description:
      'Approachable, parent-friendly announcements, activity highlights, and academic communication graphics structured for clarity and trust.',
    objective: 'Communicate school updates and admissions messaging clearly to parents on mobile feeds.',
    contribution: 'Information structuring, visual layout design, and consistent brand-aligned creatives.',
    toolsUsed: ['Canva', 'Content Planning'],
    imageUrl: resolveUrl(
      getProjectLinkById('graphicDesignsForPortfolio', 'gd-eurokids-school')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    driveFolder: 'Graphic designs for portfolio',
    links: {
      googleDrive: resolveUrl(
        getProjectLinkById('graphicDesignsForPortfolio', 'gd-eurokids-school')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      canva: resolveUrl(
        getProjectLinkById('graphicDesignsForPortfolio', 'gd-eurokids-school')?.canvaUrl,
        'PASTE_YOUR_CANVA_LINK_HERE'
      ),
    },
    accentColor: '#0EA5E9',
  },
  {
    id: 'gd-cad-cam-designs',
    title: 'CAD and CAM Computer Center — Course & Social Creatives',
    brandOrSubject: 'CAD and CAM Computer Center',
    category: 'Social Media Creatives',
    origin: 'Project / Client Work',
    status: 'Completed',
    description:
      'Technical institute promotional graphics, course highlight posts, and student-oriented announcements designed for clarity and high legibility.',
    objective: 'Present technical training courses in an accessible, modern visual format.',
    contribution: 'Concepting, copy layout, typography hierarchy, and graphic production.',
    toolsUsed: ['Canva', 'Social Media Management'],
    imageUrl: resolveUrl(
      getProjectLinkById('graphicDesignsForPortfolio', 'gd-cad-cam-designs')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    driveFolder: 'Graphic designs for portfolio',
    links: {
      googleDrive: resolveUrl(
        getProjectLinkById('graphicDesignsForPortfolio', 'gd-cad-cam-designs')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      canva: resolveUrl(
        getProjectLinkById('graphicDesignsForPortfolio', 'gd-cad-cam-designs')?.canvaUrl,
        'PASTE_YOUR_CANVA_LINK_HERE'
      ),
    },
    accentColor: '#2563EB',
  },
  {
    id: 'gd-independent-branding',
    title: 'Minimalist Luxury Branding & Promotional Series',
    brandOrSubject: 'Independent Studio Exploration',
    category: 'Branding Concepts',
    origin: 'Independent Concept',
    status: 'Completed',
    description:
      'Self-initiated graphic design and branding concept exploring monochrome palettes, editorial grid discipline, and promotional campaign posters.',
    objective: 'Develop agency-level layout precision and visual restraint in independent practice.',
    contribution: 'Full concept development, typography selection, grid systems, and mock presentation.',
    toolsUsed: ['Canva', 'Visual Communication', 'Creative Strategy'],
    imageUrl: resolveUrl(
      getProjectLinkById('graphicDesignsForPortfolio', 'gd-independent-branding')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    driveFolder: 'Graphic designs for portfolio',
    links: {
      googleDrive: resolveUrl(
        getProjectLinkById('graphicDesignsForPortfolio', 'gd-independent-branding')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      canva: resolveUrl(
        getProjectLinkById('graphicDesignsForPortfolio', 'gd-independent-branding')?.canvaUrl,
        'PASTE_YOUR_CANVA_LINK_HERE'
      ),
    },
    accentColor: '#A8B0BC',
  },
  {
    id: 'gd-original-promotional',
    title: 'Original Promotional & Event Poster Concepts',
    brandOrSubject: 'Original Design Practice',
    category: 'Other Original Designs',
    origin: 'Independent Concept',
    status: 'Completed',
    description:
      'Collection of standalone promotional posters and digital campaign banners built to practice focal hierarchy, contrast, and call-to-action placement.',
    objective: 'Sharpen visual hook placement and readable typography across varying aspect ratios.',
    contribution: 'End-to-end visual design and layout iteration.',
    toolsUsed: ['Canva', 'Graphic Design'],
    imageUrl: resolveUrl(
      getProjectLinkById('graphicDesignsForPortfolio', 'gd-original-promotional')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    driveFolder: 'Graphic designs for portfolio',
    links: {
      googleDrive: resolveUrl(
        getProjectLinkById('graphicDesignsForPortfolio', 'gd-original-promotional')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      canva: resolveUrl(
        getProjectLinkById('graphicDesignsForPortfolio', 'gd-original-promotional')?.canvaUrl,
        'PASTE_YOUR_CANVA_LINK_HERE'
      ),
    },
    accentColor: '#6366F1',
  },
];

/**
 * ============================================================================
 * 6. SECTION E — INFOGRAPHICS FOR PORTFOLIO
 * Google Drive folder: "Infographics for portfolio"
 * Supports multiple images per project (`images: [...]`).
 * ============================================================================
 */
export const INFOGRAPHICS_DATA: InfographicItem[] = [
  {
    id: 'info-digital-marketing',
    title: 'Digital Marketing Frameworks & Funnel Storytelling',
    category: 'Digital Marketing Infographics',
    origin: 'Independent Concept',
    status: 'Completed',
    description:
      'Multi-slide visual breakdowns explaining core digital marketing concepts, audience touchpoints, and content strategy pillars in clear, scannable blocks.',
    objective: 'Make marketing frameworks easy to understand in 10 seconds on mobile screens.',
    contribution: 'Concept structuring, copy condensation, visual hierarchy, and multi-slide design.',
    toolsUsed: ['Canva', 'Infographic Design', 'Content Creation'],
    images: [
      resolveUrl(
        getProjectLinkById('infographicsForPortfolio', 'info-digital-marketing')?.previewImageUrl,
        '[ADD PROJECT IMAGE HERE]'
      ),
      '[ADD PROJECT IMAGE HERE]',
    ],
    driveFolder: 'Infographics for portfolio',
    links: {
      googleDrive: resolveUrl(
        getProjectLinkById('infographicsForPortfolio', 'info-digital-marketing')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      canva: resolveUrl(
        getProjectLinkById('infographicsForPortfolio', 'info-digital-marketing')?.canvaUrl,
        'PASTE_YOUR_CANVA_LINK_HERE'
      ),
    },
  },
  {
    id: 'info-educational-carousel',
    title: 'Educational Carousel Designs for Social Feeds',
    category: 'Educational Carousel Designs',
    origin: 'Independent Concept',
    status: 'Completed',
    description:
      'Swipeable multi-slide educational carousels designed with hook cover slides, paced mid-slide explanations, and clear closing takeaways.',
    objective: 'Improve knowledge retention and swipe-through flow using structured typographic rhythm.',
    contribution: 'Slide-by-slide scripting, visual pacing, icon pairing, and carousel export.',
    toolsUsed: ['Canva', 'ChatGPT', 'Visual Communication'],
    images: [
      resolveUrl(
        getProjectLinkById('infographicsForPortfolio', 'info-educational-carousel')?.previewImageUrl,
        '[ADD PROJECT IMAGE HERE]'
      ),
      '[ADD PROJECT IMAGE HERE]',
      '[ADD PROJECT IMAGE HERE]',
    ],
    driveFolder: 'Infographics for portfolio',
    links: {
      googleDrive: resolveUrl(
        getProjectLinkById('infographicsForPortfolio', 'info-educational-carousel')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      canva: resolveUrl(
        getProjectLinkById('infographicsForPortfolio', 'info-educational-carousel')?.canvaUrl,
        'PASTE_YOUR_CANVA_LINK_HERE'
      ),
    },
  },
  {
    id: 'info-educational-visuals',
    title: 'Educational & Informational Visual Explainers',
    category: 'Educational Infographics',
    origin: 'Independent Concept',
    status: 'Completed',
    description:
      'Single-frame informational graphics built to simplify technical or business concepts into clean, step-by-step visual diagrams.',
    objective: 'Translate dense reading material into structured, shareable educational graphics.',
    contribution: 'Research synthesis, diagram layout, colour coding, and typography.',
    toolsUsed: ['Canva', 'Google Gemini', 'Infographic Design'],
    images: [
      resolveUrl(
        getProjectLinkById('infographicsForPortfolio', 'info-educational-visuals')?.previewImageUrl,
        '[ADD PROJECT IMAGE HERE]'
      ),
      '[ADD PROJECT IMAGE HERE]',
    ],
    driveFolder: 'Infographics for portfolio',
    links: {
      googleDrive: resolveUrl(
        getProjectLinkById('infographicsForPortfolio', 'info-educational-visuals')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      canva: resolveUrl(
        getProjectLinkById('infographicsForPortfolio', 'info-educational-visuals')?.canvaUrl,
        'PASTE_YOUR_CANVA_LINK_HERE'
      ),
    },
  },
  {
    id: 'info-data-visualisation',
    title: 'Structured Data Visualisation & Comparison Layouts',
    category: 'Data Visualisation',
    origin: 'Independent Concept',
    status: 'Completed',
    description:
      'Visual comparison boards and clean chart-based storytelling layouts focused on clarity, proportion, and readable labels.',
    objective: 'Present comparative information honestly without visual clutter or distortion.',
    contribution: 'Visual hierarchy, chart styling, annotation placement, and editorial layout.',
    toolsUsed: ['Canva', 'Google Sheets', 'Visual Communication'],
    images: [
      resolveUrl(
        getProjectLinkById('infographicsForPortfolio', 'info-data-visualisation')?.previewImageUrl,
        '[ADD PROJECT IMAGE HERE]'
      ),
    ],
    driveFolder: 'Infographics for portfolio',
    links: {
      googleDrive: resolveUrl(
        getProjectLinkById('infographicsForPortfolio', 'info-data-visualisation')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      canva: resolveUrl(
        getProjectLinkById('infographicsForPortfolio', 'info-data-visualisation')?.canvaUrl,
        'PASTE_YOUR_CANVA_LINK_HERE'
      ),
    },
  },
];

/**
 * ============================================================================
 * 7. SECTION F — SOCIAL MEDIA MANAGEMENT
 * Google Drive folder: "Social media management"
 * Note: Zero fabricated follower, view, or engagement figures.
 * ============================================================================
 */
export const SOCIAL_MEDIA_CASE_STUDY: SocialMediaCaseStudy = {
  id: 'smm-cad-cam-center',
  clientName: 'CAD and CAM Computer Center',
  driveFolder: 'Social media management',
  status: 'Completed',
  overview:
    'Hands-on social media content creation, visual design, and publishing workflow project for CAD and CAM Computer Center—focused on presenting technical training programmes clearly and consistently online.',
  objectives: [
    'Establish a consistent, professional visual identity across social media posts and reels.',
    'Communicate course offerings, software skills, and student updates in an approachable format.',
    'Organise content planning so topics, creatives, and captions follow a repeatable schedule.',
  ],
  myContribution: [
    'Planned content themes covering course highlights, educational tips, and institute announcements.',
    'Designed static Instagram posts, promotional graphics, and short-form Reels cover visuals.',
    'Drafted captions, calls to action, and topic-relevant hashtag groups.',
    'Managed creative assets and documented available insights screenshots inside Google Drive.',
  ],
  toolsUsed: ['Canva', 'Google Sheets', 'Google Drive', 'ChatGPT', 'Google Gemini'],
  creativeExamples: [
    {
      id: 'smm-ex-posts',
      title: 'Instagram Course & Promotional Posts',
      format: 'Instagram Post',
      description:
        'Clean grid-ready static posts highlighting technical courses, admissions messaging, and student-centric information.',
      imageUrl: resolveUrl(
        getProjectLinkById('socialMediaManagement', 'smm-ex-posts')?.previewImageUrl,
        '[ADD PROJECT IMAGE HERE]'
      ),
      link: resolveUrl(
        getProjectLinkById('socialMediaManagement', 'smm-ex-posts')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
    },
    {
      id: 'smm-ex-reels',
      title: 'Reels & Short-Form Video Visuals',
      format: 'Reels / Video Example',
      description:
        'Short-form video concepts and vertical cover designs built to grab attention in the first frame.',
      imageUrl: resolveUrl(
        getProjectLinkById('socialMediaManagement', 'smm-ex-reels')?.previewImageUrl,
        '[ADD PROJECT IMAGE HERE]'
      ),
      link: resolveUrl(
        getProjectLinkById('socialMediaManagement', 'smm-ex-reels')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
    },
    {
      id: 'smm-ex-planning',
      title: 'Content Planning & Calendar Structure',
      format: 'Content Planning',
      description:
        'Structured Google Sheets content tracker mapping topics, formats, captions, and publishing readiness.',
      imageUrl: resolveUrl(
        getProjectLinkById('socialMediaManagement', 'smm-ex-planning')?.previewImageUrl,
        '[ADD PROJECT IMAGE HERE]'
      ),
      link: resolveUrl(
        getProjectLinkById('socialMediaManagement', 'smm-ex-planning')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
    },
  ],
  performanceScreenshots: [
    {
      id: 'smm-perf-1',
      caption: 'Account Insights Screenshot 1',
      imageUrl: resolveUrl(
        getProjectLinkById('socialMediaManagement', 'smm-perf-1')?.previewImageUrl,
        '[ADD PROJECT IMAGE HERE]'
      ),
    },
    {
      id: 'smm-perf-2',
      caption: 'Account Insights Screenshot 2',
      imageUrl: resolveUrl(
        getProjectLinkById('socialMediaManagement', 'smm-perf-2')?.previewImageUrl,
        '[ADD PROJECT IMAGE HERE]'
      ),
    },
  ],
  availableResultsNote:
    'Campaign deliverables, content planning sheets, and available insights documentation are organised inside the "Social media management" folder without synthetic follower or reach metrics.',
  relevantLinks: {
    googleDrive: GOOGLE_DRIVE_FOLDER_LINKS.socialMediaManagement,
    canva: resolveUrl(
      getProjectLinkById('socialMediaManagement', 'smm-ex-posts')?.canvaUrl,
      'PASTE_YOUR_CANVA_LINK_HERE'
    ),
    instagram: '[ADD LIVE WEBSITE LINK HERE]',
  },
};

/**
 * ============================================================================
 * 8. SECTION G — WEBSITE AND CANVA LINKS
 * Google Drive folder: "Website and Canva links"
 * ============================================================================
 */
export const WEBSITE_PROJECTS_DATA: WebsiteProjectItem[] = [
  {
    id: 'web-cad-cam',
    title: 'CAD and CAM Computer Center Website',
    category: 'Educational Institute Website',
    status: 'Completed',
    objective:
      'Provide prospective students with clear course information, institute overview, and direct inquiry pathways.',
    overview:
      'Responsive institute website presenting technical CAD/CAM training programmes, structured course highlights, and accessible contact options across mobile and desktop devices.',
    contribution:
      'Designed the layout structure, wrote and organised course content, built responsive sections, and prepared visual assets.',
    toolsUsed: ['Website Development', 'Lovable AI', 'Google AI Studio', 'Canva'],
    imageUrl: resolveUrl(
      getProjectLinkById('websiteAndCanvaLinks', 'web-cad-cam')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    driveFolder: 'Website and Canva links',
    links: {
      liveWebsite: resolveUrl(
        getProjectLinkById('websiteAndCanvaLinks', 'web-cad-cam')?.liveWebsiteUrl,
        'PASTE_YOUR_LIVE_WEBSITE_LINK_HERE'
      ),
      googleDrive: resolveUrl(
        getProjectLinkById('websiteAndCanvaLinks', 'web-cad-cam')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      documentation: resolveUrl(
        getProjectLinkById('websiteAndCanvaLinks', 'web-cad-cam')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
    },
  },
  {
    id: 'web-adory-creatives',
    title: 'Adory Creatives Website',
    category: 'Creative Brand Website',
    status: 'Completed',
    objective:
      'Showcase creative services, design direction, and brand capabilities in a clean, conversion-ready web experience.',
    overview:
      'Modern service-focused web presence crafted to present creative offerings, visual aesthetics, and clear visitor navigation.',
    contribution:
      'Page architecture, copy hierarchy, visual styling, and interactive front-end build.',
    toolsUsed: ['Website Development', 'Creative Strategy', 'Lovable AI', 'Canva'],
    imageUrl: resolveUrl(
      getProjectLinkById('websiteAndCanvaLinks', 'web-adory-creatives')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    driveFolder: 'Website and Canva links',
    links: {
      liveWebsite: resolveUrl(
        getProjectLinkById('websiteAndCanvaLinks', 'web-adory-creatives')?.liveWebsiteUrl,
        'PASTE_YOUR_LIVE_WEBSITE_LINK_HERE'
      ),
      googleDrive: resolveUrl(
        getProjectLinkById('websiteAndCanvaLinks', 'web-adory-creatives')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      documentation: resolveUrl(
        getProjectLinkById('websiteAndCanvaLinks', 'web-adory-creatives')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
    },
  },
  {
    id: 'web-eurokids-attendance',
    title: 'EuroKids Franchise School Attendance Project',
    category: 'Practical Web Application Project',
    status: 'Completed',
    objective:
      'Simplify daily school attendance tracking through an intuitive, accessible browser-based workflow.',
    overview:
      'Practical franchise school attendance management project designed around clean daily check-in flows, readable student lists, and straightforward administrative usability.',
    contribution:
      'Workflow planning, UI/UX layout, functional web build, and practical documentation.',
    toolsUsed: ['Website Development', 'Google AI Studio', 'Lovable AI'],
    imageUrl: resolveUrl(
      getProjectLinkById('websiteAndCanvaLinks', 'web-eurokids-attendance')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    driveFolder: 'Website and Canva links',
    links: {
      liveWebsite: resolveUrl(
        getProjectLinkById('websiteAndCanvaLinks', 'web-eurokids-attendance')?.liveWebsiteUrl,
        'PASTE_YOUR_LIVE_WEBSITE_LINK_HERE'
      ),
      googleDrive: resolveUrl(
        getProjectLinkById('websiteAndCanvaLinks', 'web-eurokids-attendance')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
      documentation: resolveUrl(
        getProjectLinkById('websiteAndCanvaLinks', 'web-eurokids-attendance')?.driveFileUrl,
        'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
      ),
    },
  },
];

export const CANVA_PROJECTS_DATA: CanvaProjectItem[] = [
  {
    id: 'canva-proj-1',
    title: 'Brand & Social Media Design Kit',
    category: 'Social Media Templates',
    description: 'Editable Canva collection featuring structured promotional and informational post layouts.',
    previewImageUrl: resolveUrl(
      getProjectLinkById('websiteAndCanvaLinks', 'canva-proj-1')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    canvaLink: resolveUrl(
      getProjectLinkById('websiteAndCanvaLinks', 'canva-proj-1')?.canvaUrl,
      'PASTE_YOUR_CANVA_LINK_HERE'
    ),
    driveLink: resolveUrl(
      getProjectLinkById('websiteAndCanvaLinks', 'canva-proj-1')?.driveFileUrl,
      'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
    ),
  },
  {
    id: 'canva-proj-2',
    title: 'Educational Carousel & Infographic Deck',
    category: 'Carousel & Infographic',
    description: 'Multi-page Canva presentation and carousel layouts built for clear visual storytelling.',
    previewImageUrl: resolveUrl(
      getProjectLinkById('websiteAndCanvaLinks', 'canva-proj-2')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    canvaLink: resolveUrl(
      getProjectLinkById('websiteAndCanvaLinks', 'canva-proj-2')?.canvaUrl,
      'PASTE_YOUR_CANVA_LINK_HERE'
    ),
    driveLink: resolveUrl(
      getProjectLinkById('websiteAndCanvaLinks', 'canva-proj-2')?.driveFileUrl,
      'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
    ),
  },
  {
    id: 'canva-proj-3',
    title: 'YouTube & Reels Thumbnail Templates',
    category: 'Thumbnail Compositions',
    description: 'Separate 16:9 YouTube and 9:16 Reels visual hook templates built with strong focal contrast.',
    previewImageUrl: resolveUrl(
      getProjectLinkById('websiteAndCanvaLinks', 'canva-proj-3')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    canvaLink: resolveUrl(
      getProjectLinkById('websiteAndCanvaLinks', 'canva-proj-3')?.canvaUrl,
      'PASTE_YOUR_CANVA_LINK_HERE'
    ),
    driveLink: resolveUrl(
      getProjectLinkById('websiteAndCanvaLinks', 'canva-proj-3')?.driveFileUrl,
      'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
    ),
  },
];

/**
 * ============================================================================
 * 9. SECTION H — YOUTUBE AND INSTAGRAM THUMBNAIL
 * Google Drive folder: "YouTube and Instagram thumbnail"
 * IMPORTANT: YouTube (16:9) and Instagram Reels Covers (9:16) are strictly
 * independent galleries with distinct designs, poses, expressions, and hooks.
 * ============================================================================
 */
export const YOUTUBE_THUMBNAILS_DATA: ThumbnailShowcaseItem[] = [
  {
    id: 'yt-fitness',
    platform: 'YouTube',
    niche: 'Fitness',
    title: 'Fitness Niche — High-Energy Transformation Hook',
    visualHook: '3-Word Bold Headline + Subject Contrast Rim Light',
    compositionNote:
      '16:9 horizontal rule-of-thirds split: expressive subject on right third, high-contrast typographic hook and subtle progress cue on left.',
    poseAndExpression: 'Focused athletic stance with confident forward gaze and crisp edge separation.',
    toolsUsed: ['Canva', 'Abhishek photographs portfolio'],
    imageUrl: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'yt-fitness')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    canvaLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'yt-fitness')?.canvaUrl,
      'PASTE_YOUR_CANVA_LINK_HERE'
    ),
    driveLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'yt-fitness')?.driveFileUrl,
      'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
    ),
    accentTone: '#EF4444',
  },
  {
    id: 'yt-technology',
    platform: 'YouTube',
    niche: 'Technology',
    title: 'Technology Niche — AI & Tool Breakdown Hook',
    visualHook: 'Clean UI Element + Sharp Curiosity Headline',
    compositionNote:
      '16:9 dark obsidian canvas with electric-blue depth glow, oversized product/UI cutout, and concise 2-line comparison headline.',
    poseAndExpression: 'Analytical, inquisitive expression gesturing toward the highlighted tech interface.',
    toolsUsed: ['Canva', 'Google Gemini', 'Abhishek photographs portfolio'],
    imageUrl: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'yt-technology')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    canvaLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'yt-technology')?.canvaUrl,
      'PASTE_YOUR_CANVA_LINK_HERE'
    ),
    driveLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'yt-technology')?.driveFileUrl,
      'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
    ),
    accentTone: '#3B82F6',
  },
  {
    id: 'yt-education',
    platform: 'YouTube',
    niche: 'Education',
    title: 'Education Niche — Concept Clarity & Roadmap',
    visualHook: 'Structured Step Visual + Clear Outcome Promise',
    compositionNote:
      '16:9 warm off-white and charcoal contrast layout with clean whiteboard/diagram callout and approachable subject framing.',
    poseAndExpression: 'Warm, welcoming teaching posture pointing clearly to the core takeaway.',
    toolsUsed: ['Canva', 'Abhishek photographs portfolio'],
    imageUrl: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'yt-education')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    canvaLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'yt-education')?.canvaUrl,
      'PASTE_YOUR_CANVA_LINK_HERE'
    ),
    driveLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'yt-education')?.driveFileUrl,
      'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
    ),
    accentTone: '#F59E0B',
  },
  {
    id: 'yt-digital-marketing',
    platform: 'YouTube',
    niche: 'Digital Marketing',
    title: 'Digital Marketing Niche — Strategy & Growth Playbook',
    visualHook: 'Editorial Studio Portrait + High-Intent Strategy Hook',
    compositionNote:
      '16:9 studio-lit composition pairing sharp portrait framing with minimalist silver/blue campaign architecture cues.',
    poseAndExpression: 'Assured, strategic studio expression suited for marketing case breakdowns.',
    toolsUsed: ['Canva', 'Creative Strategy', 'Abhishek photographs portfolio'],
    imageUrl: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'yt-digital-marketing')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    canvaLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'yt-digital-marketing')?.canvaUrl,
      'PASTE_YOUR_CANVA_LINK_HERE'
    ),
    driveLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'yt-digital-marketing')?.driveFileUrl,
      'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
    ),
    accentTone: '#2563EB',
  },
];

export const INSTAGRAM_REELS_COVERS_DATA: ThumbnailShowcaseItem[] = [
  {
    id: 'ig-fitness',
    platform: 'Instagram',
    niche: 'Fitness',
    title: 'Fitness Reels Cover — Vertical Routine Hook',
    visualHook: 'Centered Safe-Zone Headline · Kinetic Vertical Framing',
    compositionNote:
      'Independent 9:16 vertical composition engineered around Instagram grid crop safe-zones (center 4:5 focal lock) with bold bottom-to-top depth.',
    poseAndExpression: 'Dynamic mid-motion portrait pose—distinct from the horizontal YouTube setup.',
    toolsUsed: ['Canva', 'Abhishek photographs portfolio'],
    imageUrl: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'ig-fitness')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    canvaLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'ig-fitness')?.canvaUrl,
      'PASTE_YOUR_CANVA_LINK_HERE'
    ),
    driveLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'ig-fitness')?.driveFileUrl,
      'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
    ),
    accentTone: '#F97316',
  },
  {
    id: 'ig-technology',
    platform: 'Instagram',
    niche: 'Technology',
    title: 'Technology Reels Cover — Quick AI Workflow Tip',
    visualHook: 'Vertical Stack Typography + Electric Rim Lighting',
    compositionNote:
      'Independent 9:16 vertical layout keeping top/bottom UI overlays clear while anchoring a tight upper-body portrait and crisp 3-word hook.',
    poseAndExpression: 'Close-up expressive reaction holding focus on the center focal zone.',
    toolsUsed: ['Canva', 'Abhishek photographs portfolio'],
    imageUrl: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'ig-technology')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    canvaLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'ig-technology')?.canvaUrl,
      'PASTE_YOUR_CANVA_LINK_HERE'
    ),
    driveLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'ig-technology')?.driveFileUrl,
      'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
    ),
    accentTone: '#38BDF8',
  },
  {
    id: 'ig-education',
    platform: 'Instagram',
    niche: 'Education',
    title: 'Education Reels Cover — 60-Second Concept Breakdown',
    visualHook: 'Editorial Note Card + Clean Portrait Anchor',
    compositionNote:
      'Independent 9:16 vertical design balancing an editorial checklist card above a centered portrait so the 1:1 profile grid preview stays legible.',
    poseAndExpression: 'Engaged, conversational expression tailored for short-form vertical storytelling.',
    toolsUsed: ['Canva', 'Abhishek photographs portfolio'],
    imageUrl: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'ig-education')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    canvaLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'ig-education')?.canvaUrl,
      'PASTE_YOUR_CANVA_LINK_HERE'
    ),
    driveLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'ig-education')?.driveFileUrl,
      'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
    ),
    accentTone: '#10B981',
  },
  {
    id: 'ig-digital-marketing',
    platform: 'Instagram',
    niche: 'Digital Marketing',
    title: 'Digital Marketing Reels Cover — Hook & Positioning Series',
    visualHook: 'Minimalist Luxury Type Stack + Sharp Studio Portrait',
    compositionNote:
      'Independent 9:16 vertical design built for mobile-first Reels browsing, avoiding horizontal cropping and placing bold editorial serif/sans hooks cleanly.',
    poseAndExpression: 'Sharp studio half-turn pose with direct eye contact and clean negative space.',
    toolsUsed: ['Canva', 'Creative Strategy', 'Abhishek photographs portfolio'],
    imageUrl: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'ig-digital-marketing')?.previewImageUrl,
      '[ADD PROJECT IMAGE HERE]'
    ),
    canvaLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'ig-digital-marketing')?.canvaUrl,
      'PASTE_YOUR_CANVA_LINK_HERE'
    ),
    driveLink: resolveUrl(
      getProjectLinkById('youtubeAndInstagramThumbnail', 'ig-digital-marketing')?.driveFileUrl,
      'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE'
    ),
    accentTone: '#6366F1',
  },
];

// ============================================================================
// AUTO-SYNC EXTRA PROJECTS ADDED IN `src/data/portfolioLinks.ts`
// ============================================================================
const knownGraphicIds = new Set(GRAPHIC_DESIGNS_DATA.map((i) => i.id));
PORTFOLIO_CATEGORY_LINKS.graphicDesignsForPortfolio.projects.forEach((extra) => {
  if (!knownGraphicIds.has(extra.id)) {
    GRAPHIC_DESIGNS_DATA.push({
      id: extra.id,
      title: extra.title,
      brandOrSubject: extra.title,
      category: 'Promotional Graphics',
      origin: 'Project / Client Work',
      status: 'Completed',
      description: extra.description,
      objective: extra.description,
      contribution: 'Visual design and creative layout.',
      toolsUsed: ['Canva', 'Graphic Design'],
      imageUrl: resolveUrl(extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]'),
      driveFolder: 'Graphic designs for portfolio',
      links: {
        googleDrive: extra.driveFileUrl,
        canva: extra.canvaUrl,
      },
      accentColor: '#3B82F6',
    });
  }
});

const knownInfoIds = new Set(INFOGRAPHICS_DATA.map((i) => i.id));
PORTFOLIO_CATEGORY_LINKS.infographicsForPortfolio.projects.forEach((extra) => {
  if (!knownInfoIds.has(extra.id)) {
    INFOGRAPHICS_DATA.push({
      id: extra.id,
      title: extra.title,
      category: 'Educational Infographics',
      origin: 'Independent Concept',
      status: 'Completed',
      description: extra.description,
      objective: extra.description,
      contribution: 'Visual storytelling and infographic layout.',
      toolsUsed: ['Canva', 'Infographic Design'],
      images: [resolveUrl(extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]')],
      driveFolder: 'Infographics for portfolio',
      links: {
        googleDrive: extra.driveFileUrl,
        canva: extra.canvaUrl,
      },
    });
  }
});

const knownCertIds = new Set(CERTIFICATIONS_DATA.map((i) => i.id));
PORTFOLIO_CATEGORY_LINKS.certification.projects.forEach((extra) => {
  if (!knownCertIds.has(extra.id)) {
    CERTIFICATIONS_DATA.push({
      id: extra.id,
      title: extra.title,
      issuer: 'Certification',
      programmeDetails: extra.description,
      completionDate: '[ADD COMPLETION DATE HERE]',
      certificateImageUrl: resolveUrl(extra.previewImageUrl, '[ADD CERTIFICATE IMAGE HERE]'),
      certificateLink: extra.driveFileUrl,
      driveFolder: 'Certification',
    });
  }
});

const knownAutomationIds = new Set(AI_AUTOMATION_DATA.projects.map((i) => i.id));
PORTFOLIO_CATEGORY_LINKS.aiAutomationSystem.projects.forEach((extra) => {
  if (!knownAutomationIds.has(extra.id)) {
    AI_AUTOMATION_DATA.projects.push({
      id: extra.id,
      title: extra.title,
      status: 'Completed',
      driveFolder: 'AI automation system',
      description: extra.description,
      objective: extra.description,
      contribution: 'Automation design and implementation.',
      toolsUsed: ['Make.com', 'Google Gemini', 'Google Sheets'],
      screenshotUrl: resolveUrl(extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]'),
      driveLink: extra.driveFileUrl,
      highlights: [extra.description],
    });
  }
});

const knownSmmIds = new Set([
  ...SOCIAL_MEDIA_CASE_STUDY.creativeExamples.map((i) => i.id),
  ...SOCIAL_MEDIA_CASE_STUDY.performanceScreenshots.map((i) => i.id),
]);
PORTFOLIO_CATEGORY_LINKS.socialMediaManagement.projects.forEach((extra) => {
  if (!knownSmmIds.has(extra.id)) {
    SOCIAL_MEDIA_CASE_STUDY.creativeExamples.push({
      id: extra.id,
      title: extra.title,
      format: 'Instagram Post',
      description: extra.description,
      imageUrl: resolveUrl(extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]'),
      link: extra.driveFileUrl,
    });
  }
});

const knownWebIds = new Set(WEBSITE_PROJECTS_DATA.map((i) => i.id));
const knownCanvaIds = new Set(CANVA_PROJECTS_DATA.map((i) => i.id));
PORTFOLIO_CATEGORY_LINKS.websiteAndCanvaLinks.projects.forEach((extra) => {
  if (!knownWebIds.has(extra.id) && !knownCanvaIds.has(extra.id)) {
    if (extra.liveWebsiteUrl !== undefined) {
      WEBSITE_PROJECTS_DATA.push({
        id: extra.id,
        title: extra.title,
        category: 'Website Development',
        status: 'Completed',
        objective: extra.description,
        overview: extra.description,
        contribution: 'Web design and development.',
        toolsUsed: ['Website Development'],
        imageUrl: resolveUrl(extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]'),
        driveFolder: 'Website and Canva links',
        links: {
          liveWebsite: extra.liveWebsiteUrl,
          googleDrive: extra.driveFileUrl,
        },
      });
    } else {
      CANVA_PROJECTS_DATA.push({
        id: extra.id,
        title: extra.title,
        category: 'Canva Design',
        description: extra.description,
        previewImageUrl: resolveUrl(extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]'),
        canvaLink: extra.canvaUrl || 'PASTE_YOUR_CANVA_LINK_HERE',
        driveLink: extra.driveFileUrl,
      });
    }
  }
});

const knownYtIds = new Set(YOUTUBE_THUMBNAILS_DATA.map((i) => i.id));
const knownIgIds = new Set(INSTAGRAM_REELS_COVERS_DATA.map((i) => i.id));
PORTFOLIO_CATEGORY_LINKS.youtubeAndInstagramThumbnail.projects.forEach((extra) => {
  if (!knownYtIds.has(extra.id) && !knownIgIds.has(extra.id)) {
    const isIg = /instagram|reels|9:16/i.test(extra.title + extra.description);
    if (isIg) {
      INSTAGRAM_REELS_COVERS_DATA.push({
        id: extra.id,
        platform: 'Instagram',
        niche: 'Digital Marketing',
        title: extra.title,
        visualHook: extra.description,
        compositionNote: extra.description,
        poseAndExpression: 'Independent 9:16 vertical cover design.',
        toolsUsed: ['Canva'],
        imageUrl: resolveUrl(extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]'),
        canvaLink: extra.canvaUrl || 'PASTE_YOUR_CANVA_LINK_HERE',
        driveLink: extra.driveFileUrl,
        accentTone: '#3B82F6',
      });
    } else {
      YOUTUBE_THUMBNAILS_DATA.push({
        id: extra.id,
        platform: 'YouTube',
        niche: 'Digital Marketing',
        title: extra.title,
        visualHook: extra.description,
        compositionNote: extra.description,
        poseAndExpression: '16:9 YouTube thumbnail design.',
        toolsUsed: ['Canva'],
        imageUrl: resolveUrl(extra.previewImageUrl, '[ADD PROJECT IMAGE HERE]'),
        canvaLink: extra.canvaUrl || 'PASTE_YOUR_CANVA_LINK_HERE',
        driveLink: extra.driveFileUrl,
        accentTone: '#3B82F6',
      });
    }
  }
});

