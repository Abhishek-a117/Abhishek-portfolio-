import { X } from 'lucide-react';
import { useEffect } from 'react';

interface EditingGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export default function EditingGuideModal({ open, onClose }: EditingGuideModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="editing-guide-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border studio-hairline bg-[#111318] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b studio-hairline px-6 py-5">
          <div>
            <p className="font-mono text-xs text-[#3B82F6]">NON-CODER CONTENT GUIDE</p>
            <h2 id="editing-guide-title" className="mt-1 font-display text-xl font-semibold text-[#F5F3EE]">
              How to Update Your Google Drive &amp; Project Links
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editing guide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border studio-hairline bg-[#0B0C0F] text-[#F5F3EE] hover:border-[#3B82F6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 overflow-y-auto p-6 text-sm leading-relaxed text-[#D4D8E0]">
          <div className="rounded-xl border studio-hairline bg-[#0B0C0F] p-4">
            <h3 className="font-display text-base font-semibold text-[#F5F3EE]">
              1. Where to paste all 8 Google Drive folder &amp; project links
            </h3>
            <p className="mt-1.5 text-[#A8B0BC]">
              Open <code className="font-mono text-[#3B82F6]">src/data/portfolioLinks.ts</code> and look for the section titled{' '}
              <strong className="text-[#F5F3EE]">EDIT YOUR GOOGLE DRIVE LINKS HERE</strong>. All 8 Google Drive folder links sit together right at the top, followed by individual project links for every folder. Contact and resume settings live in{' '}
              <code className="font-mono text-[#F5F3EE]">src/data/portfolioData.ts</code>.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-display text-base font-semibold text-[#F5F3EE]">
                2. How to paste a Google Drive folder or file link
              </h3>
              <p className="mt-1 text-[#A8B0BC]">
                In Google Drive, right-click your folder or file, choose <strong>Share</strong>, set General Access to <strong>Anyone with the link (Viewer)</strong>, and click <strong>Copy link</strong>. Replace <code className="font-mono text-[#3B82F6]">&quot;PASTE_YOUR_GOOGLE_DRIVE_FOLDER_LINK_HERE&quot;</code> or <code className="font-mono text-[#3B82F6]">&quot;PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE&quot;</code> with that URL inside quotes. Only links you manually paste will open—private folders are never accessed automatically.
              </p>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-[#F5F3EE]">
                3. How to add multiple projects inside any category
              </h3>
              <p className="mt-1 text-[#A8B0BC]">
                Inside <code className="font-mono text-[#F5F3EE]">src/data/portfolioLinks.ts</code>, scroll to any category (for example <code className="font-mono text-[#F5F3EE]">graphicDesignsForPortfolio</code>), copy one block from <code className="font-mono text-[#F5F3EE]">{`{`}</code> to <code className="font-mono text-[#F5F3EE]">{`},`}</code>, paste it right below, give it a new <code className="font-mono text-[#F5F3EE]">id</code>, and fill in your title, description, Drive link, Canva link, or preview image URL. New entries appear automatically on the website.
              </p>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-[#F5F3EE]">
                4. How to replace photographs and preview images
              </h3>
              <p className="mt-1 text-[#A8B0BC]">
                Place your JPG/PNG files inside <code className="font-mono text-[#F5F3EE]">public/images/</code> (for example <code className="font-mono text-[#F5F3EE]">public/images/black-suit.jpg</code>) and set <code className="font-mono text-[#F5F3EE]">previewImageUrl: &quot;/images/black-suit.jpg&quot;</code> inside <code className="font-mono text-[#F5F3EE]">src/data/portfolioLinks.ts</code>. You can also click <strong>Preview My Photo</strong> on the Hero or About portrait frames to preview your photo immediately.
              </p>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-[#F5F3EE]">
                5. How to paste Canva &amp; Live Website links
              </h3>
              <p className="mt-1 text-[#A8B0BC]">
                In Canva, click <strong>Share → Copy link</strong> (with public view access enabled) and replace <code className="font-mono text-[#3B82F6]">&quot;PASTE_YOUR_CANVA_LINK_HERE&quot;</code>. For websites, replace <code className="font-mono text-[#3B82F6]">&quot;PASTE_YOUR_LIVE_WEBSITE_LINK_HERE&quot;</code> with your live URL.
              </p>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-[#F5F3EE]">
                6. How to update your Resume &amp; Contact Details
              </h3>
              <p className="mt-1 text-[#A8B0BC]">
                Open <code className="font-mono text-[#F5F3EE]">src/data/portfolioData.ts</code> and update <code className="font-mono text-[#F5F3EE]">PERSONAL_PROFILE.contact</code> with your email, LinkedIn URL, WhatsApp link, and resume PDF path or shared Drive PDF link.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
