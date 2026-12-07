import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  ImagePlus,
  Link2,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { CategoryKey, usePortfolioLinks } from '../context/PortfolioLinksContext';
import { isUnlinkedPlaceholder, PORTFOLIO_CATEGORY_LINKS } from '../data/portfolioLinks';

export type ManagerSectionTarget = CategoryKey | 'contact';

interface CategoryLinkManagerModalProps {
  open: boolean;
  initialTarget: ManagerSectionTarget;
  onClose: () => void;
}

const CATEGORY_TABS: { key: ManagerSectionTarget; label: string }[] = [
  { key: 'abhishekPhotographsPortfolio', label: '1. Photographs' },
  { key: 'aiAutomationSystem', label: '2. AI Automation' },
  { key: 'certification', label: '3. Certification' },
  { key: 'graphicDesignsForPortfolio', label: '4. Graphic Designs' },
  { key: 'infographicsForPortfolio', label: '5. Infographics' },
  { key: 'socialMediaManagement', label: '6. Social Media' },
  { key: 'websiteAndCanvaLinks', label: '7. Websites & Canva' },
  { key: 'youtubeAndInstagramThumbnail', label: '8. Thumbnails' },
  { key: 'contact', label: 'Resume & Contact' },
];

export default function CategoryLinkManagerModal({
  open,
  initialTarget,
  onClose,
}: CategoryLinkManagerModalProps) {
  const {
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
  } = usePortfolioLinks();

  const [activeTab, setActiveTab] = useState<ManagerSectionTarget>(initialTarget);
  const [expandedLinksIds, setExpandedLinksIds] = useState<Record<string, boolean>>({});
  const [showFolderLinkInput, setShowFolderLinkInput] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newPreviewFile, setNewPreviewFile] = useState<File | null>(null);
  const [newAttachFile, setNewAttachFile] = useState<File | null>(null);
  const [showNewLinks, setShowNewLinks] = useState(false);
  const [newDriveUrl, setNewDriveUrl] = useState('');
  const [newCanvaUrl, setNewCanvaUrl] = useState('');
  const [newWebsiteUrl, setNewWebsiteUrl] = useState('');

  const [copiedCode, setCopiedCode] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTarget);
  }, [initialTarget, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isContactTab = activeTab === 'contact';
  const activeCategoryKey = !isContactTab ? activeTab : null;
  const activeMeta = activeCategoryKey ? PORTFOLIO_CATEGORY_LINKS[activeCategoryKey] : null;
  const folderValue = activeCategoryKey ? state.folderLinks[activeCategoryKey] : '';
  const folderInputDisplay = isUnlinkedPlaceholder(folderValue) ? '' : folderValue;
  const projectsList = activeCategoryKey ? state.projectsByCategory[activeCategoryKey] : [];

  const notify = (message: string) => {
    setSavedFeedback(message);
    window.setTimeout(() => setSavedFeedback(null), 3200);
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCategoryKey || !newTitle.trim()) return;

    const newId = addProjectItem(activeCategoryKey, {
      title: newTitle,
      description: newDescription || 'Portfolio item stored in folder.',
      driveFileUrl: newDriveUrl || 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
      previewImageUrl: '',
      canvaUrl: newCanvaUrl,
      liveWebsiteUrl: newWebsiteUrl,
    });

    if (newPreviewFile) {
      await uploadProjectPreview(newId, newPreviewFile);
    }
    if (newAttachFile) {
      await uploadProjectFile(newId, newAttachFile);
    }

    setNewTitle('');
    setNewDescription('');
    setNewPreviewFile(null);
    setNewAttachFile(null);
    setNewDriveUrl('');
    setNewCanvaUrl('');
    setNewWebsiteUrl('');
    setShowNewLinks(false);
    notify('Added to folder and saved in browser.');
  };

  const toggleItemLinks = (id: string) => {
    setExpandedLinksIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const generateExportCode = () => {
    const cleanJson = (val: unknown) => JSON.stringify(val, null, 2);
    return `// Generated from Abhishek Yadav Portfolio Folder Manager
export const GOOGLE_DRIVE_FOLDER_LINKS = ${cleanJson(state.folderLinks)};

export const PORTFOLIO_CATEGORY_LINKS = ${cleanJson(
      (Object.keys(PORTFOLIO_CATEGORY_LINKS) as CategoryKey[]).reduce(
        (acc, key) => {
          acc[key] = {
            categoryKey: key,
            folderName: PORTFOLIO_CATEGORY_LINKS[key].folderName,
            folderUrl: state.folderLinks[key],
            projects: state.projectsByCategory[key],
          };
          return acc;
        },
        {} as Record<string, unknown>
      )
    )};
`;
  };

  const handleCopyExport = async () => {
    try {
      await navigator.clipboard.writeText(generateExportCode());
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleDownloadExport = () => {
    const blob = new Blob([generateExportCode()], { type: 'text/typescript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolioLinks-backup.ts';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="link-manager-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border studio-hairline bg-[#111318] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b studio-hairline px-5 py-4 sm:px-7">
          <div>
            <p className="font-mono text-xs text-[#3B82F6]">PORTFOLIO FOLDER ARCHIVE &amp; UPLOAD</p>
            <h2 id="link-manager-title" className="mt-1 font-display text-xl font-semibold text-[#F5F3EE]">
              Manage Portfolio Folders, Uploads &amp; Resume
            </h2>
            <p className="mt-1 text-xs text-[#A8B0BC]">
              Upload images, PDFs, or your resume directly from your device—or attach optional links anytime.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close folder manager"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border studio-hairline bg-[#0B0C0F] text-[#F5F3EE] hover:border-[#3B82F6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Category Switcher Tabs */}
        <div className="flex gap-1.5 overflow-x-auto border-b studio-hairline bg-[#0B0C0F] px-5 py-3 sm:px-7">
          {CATEGORY_TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key);
                  setSavedFeedback(null);
                  setShowFolderLinkInput(false);
                }}
                className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#2563EB] text-white'
                    : 'border studio-hairline bg-[#13151B] text-[#A8B0BC] hover:text-[#F5F3EE]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-7">
          {savedFeedback && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-xl border border-[#3B82F6]/40 bg-[#2563EB]/15 px-4 py-2.5 text-xs font-medium text-[#F5F3EE]"
            >
              <Check className="h-4 w-4 text-[#3B82F6]" />
              <span>{savedFeedback}</span>
            </div>
          )}

          {isContactTab ? (
            <div className="space-y-6">
              {/* Direct Resume Upload Card */}
              <div className="rounded-xl border border-[#3B82F6]/35 bg-[#0B0C0F] p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-mono text-xs text-[#3B82F6]">RESUME FILE (PDF / IMAGE)</p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F3EE]">
                      Upload Your Resume Directly
                    </h3>
                    <p className="mt-1 text-xs text-[#A8B0BC]">
                      Once uploaded, the &ldquo;Download Resume&rdquo; buttons across your portfolio immediately download your file.
                    </p>
                  </div>

                  <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#3B82F6] whitespace-nowrap shrink-0">
                    <Upload className="h-4 w-4" />
                    {uploadedResume ? 'Replace Resume File' : 'Upload Resume (PDF)'}
                    <input
                      type="file"
                      accept=".pdf,image/*,.doc,.docx"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        await uploadResumeFile(file);
                        notify(`Resume "${file.name}" saved and ready for download.`);
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>

                {uploadedResume ? (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border studio-hairline bg-[#13151B] px-4 py-3">
                    <div className="flex items-center gap-2.5 text-xs text-[#F5F3EE]">
                      <FileText className="h-4 w-4 text-[#3B82F6]" />
                      <span className="font-medium">{uploadedResume.name}</span>
                      <span className="text-[#A8B0BC]">· Saved in browser</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={uploadedResume.url}
                        download={uploadedResume.name}
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border studio-hairline bg-[#0B0C0F] px-3 py-1.5 text-xs font-medium text-[#F5F3EE] hover:border-[#3B82F6]"
                      >
                        <Download className="h-3.5 w-3.5 text-[#3B82F6]" />
                        Download
                      </a>
                      <button
                        type="button"
                        onClick={async () => {
                          await removeResumeFile();
                          notify('Uploaded resume removed.');
                        }}
                        className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border studio-hairline bg-[#0B0C0F] px-3 py-1.5 text-xs text-[#A8B0BC] hover:border-red-500/60 hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-[#A8B0BC]">
                    No resume file uploaded yet. Click <strong>Upload Resume (PDF)</strong> above when ready.
                  </p>
                )}
              </div>

              {/* Contact Details */}
              <div className="space-y-4 rounded-xl border studio-hairline bg-[#0B0C0F] p-5">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F5F3EE]">
                    Contact Details (Optional)
                  </h3>
                  <p className="mt-1 text-xs text-[#A8B0BC]">
                    Leave any field blank if you do not want to display a link yet.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#D4D8E0]">Email Address</span>
                    <input
                      type="email"
                      placeholder="abhishek@example.com"
                      value={isUnlinkedPlaceholder(state.contact.email) ? '' : state.contact.email}
                      onChange={(e) =>
                        updateContact({ email: e.target.value || '[ADD EMAIL ADDRESS HERE]' })
                      }
                      className="w-full rounded-lg border studio-hairline bg-[#13151B] px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-[#A8B0BC]/50 focus:border-[#3B82F6] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#D4D8E0]">LinkedIn Profile URL</span>
                    <input
                      type="url"
                      placeholder="https://www.linkedin.com/in/..."
                      value={
                        isUnlinkedPlaceholder(state.contact.linkedinUrl) ? '' : state.contact.linkedinUrl
                      }
                      onChange={(e) =>
                        updateContact({ linkedinUrl: e.target.value || '[ADD LINKEDIN PROFILE HERE]' })
                      }
                      className="w-full rounded-lg border studio-hairline bg-[#13151B] px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-[#A8B0BC]/50 focus:border-[#3B82F6] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#D4D8E0]">WhatsApp Link</span>
                    <input
                      type="url"
                      placeholder="https://wa.me/91..."
                      value={
                        isUnlinkedPlaceholder(state.contact.whatsappUrl) ? '' : state.contact.whatsappUrl
                      }
                      onChange={(e) =>
                        updateContact({ whatsappUrl: e.target.value || '[ADD WHATSAPP LINK HERE]' })
                      }
                      className="w-full rounded-lg border studio-hairline bg-[#13151B] px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-[#A8B0BC]/50 focus:border-[#3B82F6] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#D4D8E0]">
                      External Resume Link (Optional)
                    </span>
                    <input
                      type="text"
                      placeholder="https://drive.google.com/..."
                      value={
                        isUnlinkedPlaceholder(state.contact.resumeDownloadUrl)
                          ? ''
                          : state.contact.resumeDownloadUrl
                      }
                      onChange={(e) =>
                        updateContact({ resumeDownloadUrl: e.target.value || '[ADD RESUME LINK HERE]' })
                      }
                      className="w-full rounded-lg border studio-hairline bg-[#13151B] px-3.5 py-2.5 text-sm text-[#F5F3EE] placeholder:text-[#A8B0BC]/50 focus:border-[#3B82F6] focus:outline-none"
                    />
                  </label>
                </div>
              </div>
            </div>
          ) : (
            activeCategoryKey &&
            activeMeta && (
              <>
                {/* Folder Header + Optional Drive Folder Link */}
                <div className="rounded-xl border studio-hairline bg-[#0B0C0F] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border studio-hairline bg-[#13151B]">
                        <FolderOpen className="h-5 w-5 text-[#3B82F6]" />
                      </div>
                      <div>
                        <p className="font-mono text-xs text-[#3B82F6]">FOLDER</p>
                        <h3 className="font-display text-base font-semibold text-[#F5F3EE]">
                          {activeMeta.folderName}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {!isUnlinkedPlaceholder(folderValue) && (
                        <a
                          href={folderValue}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border studio-hairline bg-[#13151B] px-3 py-1.5 text-xs font-medium text-[#3B82F6] hover:border-[#3B82F6]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Open Drive Folder
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setShowFolderLinkInput((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 rounded-lg border studio-hairline bg-[#13151B] px-3 py-1.5 text-xs font-medium text-[#D4D8E0] hover:border-[#3B82F6]/60"
                      >
                        <Link2 className="h-3.5 w-3.5 text-[#A8B0BC]" />
                        {showFolderLinkInput || !isUnlinkedPlaceholder(folderValue)
                          ? 'Folder Drive Link'
                          : 'Attach Folder Link (Optional)'}
                      </button>
                    </div>
                  </div>

                  {(showFolderLinkInput || !isUnlinkedPlaceholder(folderValue)) && (
                    <div className="mt-4 border-t studio-hairline pt-4">
                      <input
                        type="url"
                        placeholder="Optional: Paste shareable Google Drive folder link (https://drive.google.com/drive/folders/...)"
                        value={folderInputDisplay}
                        onChange={(e) => updateFolderLink(activeCategoryKey, e.target.value)}
                        className="w-full rounded-lg border studio-hairline bg-[#13151B] px-3.5 py-2.5 text-xs text-[#F5F3EE] placeholder:text-[#A8B0BC]/50 focus:border-[#3B82F6] focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* Items inside this folder */}
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F5F3EE]">
                    Items in &ldquo;{activeMeta.folderName}&rdquo; ({projectsList.length})
                  </h3>
                  <p className="mt-1 text-xs text-[#A8B0BC]">
                    Upload images or files directly to any item below. Links are completely optional.
                  </p>

                  <div className="mt-4 space-y-4">
                    {projectsList.map((proj) => {
                      const isCustom = proj.id.includes('-custom-');
                      const previewUpload = uploadedPreviews[proj.id];
                      const fileUpload = uploadedFiles[proj.id];
                      const hasAnyExternalLink =
                        !isUnlinkedPlaceholder(proj.driveFileUrl) ||
                        !isUnlinkedPlaceholder(proj.canvaUrl) ||
                        !isUnlinkedPlaceholder(proj.liveWebsiteUrl);
                      const linksOpen = Boolean(expandedLinksIds[proj.id]);

                      return (
                        <div
                          key={proj.id}
                          className="rounded-xl border studio-hairline bg-[#0B0C0F] p-4 sm:p-5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                              <label className="block space-y-1">
                                <span className="text-[11px] font-medium text-[#A8B0BC]">Title</span>
                                <input
                                  type="text"
                                  value={proj.title}
                                  onChange={(e) =>
                                    updateProjectItem(activeCategoryKey, proj.id, { title: e.target.value })
                                  }
                                  className="w-full rounded-lg border studio-hairline bg-[#13151B] px-3 py-2 text-xs font-medium text-[#F5F3EE] focus:border-[#3B82F6] focus:outline-none"
                                />
                              </label>

                              <label className="block space-y-1">
                                <span className="text-[11px] font-medium text-[#A8B0BC]">Description</span>
                                <input
                                  type="text"
                                  value={proj.description}
                                  onChange={(e) =>
                                    updateProjectItem(activeCategoryKey, proj.id, {
                                      description: e.target.value,
                                    })
                                  }
                                  className="w-full rounded-lg border studio-hairline bg-[#13151B] px-3 py-2 text-xs text-[#F5F3EE] focus:border-[#3B82F6] focus:outline-none"
                                />
                              </label>
                            </div>

                            {isCustom && (
                              <button
                                type="button"
                                onClick={() => deleteProjectItem(activeCategoryKey, proj.id)}
                                aria-label={`Remove ${proj.title}`}
                                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border studio-hairline bg-[#13151B] text-[#A8B0BC] hover:border-red-500/60 hover:text-red-400"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>

                          {/* Upload Image / Attach File Controls */}
                          <div className="mt-3 flex flex-wrap items-center gap-2.5 border-t studio-hairline pt-3">
                            <label className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border studio-hairline bg-[#13151B] px-3 py-1.5 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6]/60">
                              <ImagePlus className="h-3.5 w-3.5 text-[#3B82F6]" />
                              {previewUpload ? 'Change Image' : 'Upload Image'}
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;
                                  await uploadProjectPreview(proj.id, file);
                                  notify(`Updated preview image for "${proj.title}".`);
                                  e.target.value = '';
                                }}
                              />
                            </label>

                            <label className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border studio-hairline bg-[#13151B] px-3 py-1.5 text-xs font-medium text-[#D4D8E0] transition-colors hover:border-[#3B82F6]/60">
                              <Upload className="h-3.5 w-3.5 text-[#A8B0BC]" />
                              {fileUpload ? 'Replace File' : 'Upload File / PDF'}
                              <input
                                type="file"
                                accept="image/*,.pdf,.doc,.docx"
                                className="hidden"
                                onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  if (!file) return;
                                  await uploadProjectFile(proj.id, file);
                                  notify(`Saved "${file.name}" inside ${activeMeta.folderName}.`);
                                  e.target.value = '';
                                }}
                              />
                            </label>

                            {previewUpload && (
                              <span className="inline-flex items-center gap-1.5 text-xs text-[#A8B0BC]">
                                <Check className="h-3.5 w-3.5 text-[#3B82F6]" />
                                <span className="max-w-[140px] truncate">{previewUpload.name}</span>
                                <button
                                  type="button"
                                  onClick={() => removeProjectUpload(proj.id, 'preview')}
                                  className="text-[#A8B0BC] hover:text-red-400"
                                  aria-label="Remove uploaded preview image"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </span>
                            )}

                            {fileUpload && (
                              <span className="inline-flex items-center gap-1.5 text-xs text-[#A8B0BC]">
                                <FileText className="h-3.5 w-3.5 text-[#3B82F6]" />
                                <a
                                  href={fileUpload.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="max-w-[140px] truncate text-[#F5F3EE] hover:underline"
                                >
                                  {fileUpload.name}
                                </a>
                                <button
                                  type="button"
                                  onClick={() => removeProjectUpload(proj.id, 'file')}
                                  className="text-[#A8B0BC] hover:text-red-400"
                                  aria-label="Remove uploaded file"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </span>
                            )}

                            <button
                              type="button"
                              onClick={() => toggleItemLinks(proj.id)}
                              className="ml-auto inline-flex min-h-[34px] items-center gap-1 text-xs text-[#A8B0BC] hover:text-[#F5F3EE]"
                            >
                              <Link2 className="h-3.5 w-3.5" />
                              {hasAnyExternalLink ? 'Edit Links' : 'Optional Links'}
                              {linksOpen ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>
                          </div>

                          {linksOpen && (
                            <div className="mt-3 grid grid-cols-1 gap-3 border-t studio-hairline pt-3 sm:grid-cols-2">
                              <label className="block space-y-1">
                                <span className="text-[11px] font-medium text-[#A8B0BC]">
                                  Google Drive File Link (Optional)
                                </span>
                                <input
                                  type="url"
                                  placeholder="https://drive.google.com/file/d/..."
                                  value={
                                    isUnlinkedPlaceholder(proj.driveFileUrl) ? '' : proj.driveFileUrl
                                  }
                                  onChange={(e) =>
                                    updateProjectItem(activeCategoryKey, proj.id, {
                                      driveFileUrl:
                                        e.target.value || 'PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE',
                                    })
                                  }
                                  className="w-full rounded-lg border studio-hairline bg-[#13151B] px-3 py-2 text-xs text-[#F5F3EE] placeholder:text-[#A8B0BC]/50 focus:border-[#3B82F6] focus:outline-none"
                                />
                              </label>

                              <label className="block space-y-1">
                                <span className="text-[11px] font-medium text-[#A8B0BC]">
                                  Preview Image URL (Optional)
                                </span>
                                <input
                                  type="text"
                                  placeholder="https://... or /images/design.jpg"
                                  value={
                                    isUnlinkedPlaceholder(proj.previewImageUrl)
                                      ? ''
                                      : proj.previewImageUrl || ''
                                  }
                                  onChange={(e) =>
                                    updateProjectItem(activeCategoryKey, proj.id, {
                                      previewImageUrl: e.target.value,
                                    })
                                  }
                                  className="w-full rounded-lg border studio-hairline bg-[#13151B] px-3 py-2 text-xs text-[#F5F3EE] placeholder:text-[#A8B0BC]/50 focus:border-[#3B82F6] focus:outline-none"
                                />
                              </label>

                              {(proj.canvaUrl !== undefined ||
                                activeCategoryKey === 'graphicDesignsForPortfolio' ||
                                activeCategoryKey === 'infographicsForPortfolio' ||
                                activeCategoryKey === 'websiteAndCanvaLinks' ||
                                activeCategoryKey === 'youtubeAndInstagramThumbnail') && (
                                <label className="block space-y-1">
                                  <span className="text-[11px] font-medium text-[#A8B0BC]">
                                    Canva Link (Optional)
                                  </span>
                                  <input
                                    type="url"
                                    placeholder="https://www.canva.com/design/..."
                                    value={isUnlinkedPlaceholder(proj.canvaUrl) ? '' : proj.canvaUrl || ''}
                                    onChange={(e) =>
                                      updateProjectItem(activeCategoryKey, proj.id, {
                                        canvaUrl: e.target.value,
                                      })
                                    }
                                    className="w-full rounded-lg border studio-hairline bg-[#13151B] px-3 py-2 text-xs text-[#F5F3EE] placeholder:text-[#A8B0BC]/50 focus:border-[#3B82F6] focus:outline-none"
                                  />
                                </label>
                              )}

                              {(proj.liveWebsiteUrl !== undefined ||
                                activeCategoryKey === 'websiteAndCanvaLinks') && (
                                <label className="block space-y-1">
                                  <span className="text-[11px] font-medium text-[#A8B0BC]">
                                    Live Website URL (Optional)
                                  </span>
                                  <input
                                    type="url"
                                    placeholder="https://..."
                                    value={
                                      isUnlinkedPlaceholder(proj.liveWebsiteUrl)
                                        ? ''
                                        : proj.liveWebsiteUrl || ''
                                    }
                                    onChange={(e) =>
                                      updateProjectItem(activeCategoryKey, proj.id, {
                                        liveWebsiteUrl: e.target.value,
                                      })
                                    }
                                    className="w-full rounded-lg border studio-hairline bg-[#13151B] px-3 py-2 text-xs text-[#F5F3EE] placeholder:text-[#A8B0BC]/50 focus:border-[#3B82F6] focus:outline-none"
                                  />
                                </label>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Add New Item to Folder */}
                <form
                  onSubmit={handleAddProject}
                  className="rounded-xl border border-[#3B82F6]/35 bg-[#13151B] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Plus className="h-4 w-4 text-[#3B82F6]" />
                      <h3 className="font-display text-base font-semibold text-[#F5F3EE]">
                        Add Item to &ldquo;{activeMeta.folderName}&rdquo;
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowNewLinks((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-xs text-[#A8B0BC] hover:text-[#F5F3EE]"
                    >
                      <Link2 className="h-3.5 w-3.5" />
                      {showNewLinks ? 'Hide Optional Links' : 'Optional Links'}
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="Title (required)"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="rounded-lg border studio-hairline bg-[#0B0C0F] px-3.5 py-2.5 text-xs text-[#F5F3EE] placeholder:text-[#A8B0BC]/60 focus:border-[#3B82F6] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Short description"
                      value={newDescription}
                      onChange={(e) => setNewDescription(e.target.value)}
                      className="rounded-lg border studio-hairline bg-[#0B0C0F] px-3.5 py-2.5 text-xs text-[#F5F3EE] placeholder:text-[#A8B0BC]/60 focus:border-[#3B82F6] focus:outline-none"
                    />

                    <label className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border studio-hairline bg-[#0B0C0F] px-3.5 py-2.5 text-xs text-[#D4D8E0] hover:border-[#3B82F6]/60">
                      <span className="inline-flex items-center gap-2 truncate">
                        <ImagePlus className="h-4 w-4 shrink-0 text-[#3B82F6]" />
                        {newPreviewFile ? newPreviewFile.name : 'Upload Preview Image (Optional)'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => setNewPreviewFile(e.target.files?.[0] || null)}
                      />
                    </label>

                    <label className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border studio-hairline bg-[#0B0C0F] px-3.5 py-2.5 text-xs text-[#D4D8E0] hover:border-[#3B82F6]/60">
                      <span className="inline-flex items-center gap-2 truncate">
                        <Upload className="h-4 w-4 shrink-0 text-[#A8B0BC]" />
                        {newAttachFile ? newAttachFile.name : 'Attach File / PDF (Optional)'}
                      </span>
                      <input
                        type="file"
                        accept="image/*,.pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => setNewAttachFile(e.target.files?.[0] || null)}
                      />
                    </label>
                  </div>

                  {showNewLinks && (
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="url"
                        placeholder="Google Drive link (optional)"
                        value={newDriveUrl}
                        onChange={(e) => setNewDriveUrl(e.target.value)}
                        className="rounded-lg border studio-hairline bg-[#0B0C0F] px-3.5 py-2.5 text-xs text-[#F5F3EE] placeholder:text-[#A8B0BC]/60 focus:border-[#3B82F6] focus:outline-none"
                      />
                      <input
                        type="url"
                        placeholder="Canva link (optional)"
                        value={newCanvaUrl}
                        onChange={(e) => setNewCanvaUrl(e.target.value)}
                        className="rounded-lg border studio-hairline bg-[#0B0C0F] px-3.5 py-2.5 text-xs text-[#F5F3EE] placeholder:text-[#A8B0BC]/60 focus:border-[#3B82F6] focus:outline-none"
                      />
                      {activeCategoryKey === 'websiteAndCanvaLinks' && (
                        <input
                          type="url"
                          placeholder="Live website URL (optional)"
                          value={newWebsiteUrl}
                          onChange={(e) => setNewWebsiteUrl(e.target.value)}
                          className="rounded-lg border studio-hairline bg-[#0B0C0F] px-3.5 py-2.5 text-xs text-[#F5F3EE] placeholder:text-[#A8B0BC]/60 focus:border-[#3B82F6] focus:outline-none"
                        />
                      )}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#A8B0BC]">
                      Saved inside this folder and immediately visible in your portfolio.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#3B82F6]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add to Folder
                    </button>
                  </div>
                </form>
              </>
            )
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t studio-hairline bg-[#0B0C0F] px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyExport}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border studio-hairline bg-[#13151B] px-3.5 py-2 text-xs font-medium text-[#D4D8E0] hover:border-[#3B82F6]/60 hover:text-white"
            >
              {copiedCode ? <Check className="h-3.5 w-3.5 text-[#3B82F6]" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedCode ? 'Copied Config' : 'Copy Config'}
            </button>
            <button
              type="button"
              onClick={handleDownloadExport}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border studio-hairline bg-[#13151B] px-3.5 py-2 text-xs font-medium text-[#D4D8E0] hover:border-[#3B82F6]/60 hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              Backup
            </button>
            <button
              type="button"
              onClick={() => void resetAllToDefaults()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs text-[#A8B0BC] hover:text-[#F5F3EE]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center rounded-lg bg-[#2563EB] px-5 py-2 text-xs font-medium text-white hover:bg-[#3B82F6]"
          >
            Done &amp; View Portfolio
          </button>
        </div>
      </div>
    </div>
  );
}
