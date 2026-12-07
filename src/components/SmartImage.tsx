import React, { useRef, useState } from 'react';
import { Award, Film, FolderOpen, Globe, ImagePlus, Layers, Sparkles, Upload } from 'lucide-react';
import { isPlaceholderValue, PERSONAL_PROFILE } from '../data/portfolioData';

export type SmartImageVariant =
  | 'portrait'
  | 'graphic'
  | 'infographic'
  | 'web'
  | 'automation'
  | 'certificate'
  | 'thumbnail-yt'
  | 'thumbnail-ig'
  | 'social';

interface SmartImageProps {
  src?: string;
  alt: string;
  title: string;
  subtitle?: string;
  folderLabel?: string;
  variant?: SmartImageVariant;
  accentColor?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  allowLocalPreview?: boolean;
  onUploadPhoto?: (file: File) => void;
}

export default function SmartImage({
  src,
  alt,
  title,
  subtitle,
  folderLabel,
  variant = 'graphic',
  accentColor = '#3B82F6',
  className = '',
  imgClassName = 'h-full w-full object-cover',
  priority = false,
  allowLocalPreview = false,
  onUploadPhoto,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const effectiveSrc = localPreviewUrl || src;
  const shouldShowFallback = isPlaceholderValue(effectiveSrc) || hasError;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (onUploadPhoto) {
      onUploadPhoto(file);
    } else {
      const objectUrl = URL.createObjectURL(file);
      setLocalPreviewUrl(objectUrl);
    }
    setHasError(false);
    e.target.value = '';
  };

  if (!shouldShowFallback && effectiveSrc) {
    return (
      <div className={`relative overflow-hidden bg-[#13151B] ${className}`}>
        <img
          src={effectiveSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className={imgClassName}
        />
        {allowLocalPreview && (
          <>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#0B0C0F]/85 px-3 py-1.5 text-xs font-medium text-[#F5F3EE] backdrop-blur-md transition-colors hover:border-[#3B82F6]"
            >
              <Upload className="h-3.5 w-3.5" />
              Change Photo
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              aria-label={`Upload image for ${title}`}
            />
          </>
        )}
      </div>
    );
  }

  // Bespoke Studio Canvas Fallbacks (Zero broken image frames)
  const renderIcon = () => {
    switch (variant) {
      case 'certificate':
        return <Award className="h-5 w-5 text-[#A8B0BC]" />;
      case 'web':
        return <Globe className="h-5 w-5 text-[#A8B0BC]" />;
      case 'automation':
        return <Sparkles className="h-5 w-5 text-[#3B82F6]" />;
      case 'infographic':
        return <Layers className="h-5 w-5 text-[#A8B0BC]" />;
      case 'thumbnail-yt':
      case 'thumbnail-ig':
        return <Film className="h-5 w-5 text-[#A8B0BC]" />;
      default:
        return <ImagePlus className="h-5 w-5 text-[#A8B0BC]" />;
    }
  };

  if (variant === 'portrait') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col justify-between overflow-hidden bg-[#12141A] p-6 sm:p-8 ${className}`}
      >
        <img
          src={PERSONAL_PROFILE.studioAssets.obsidianPrism}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-lighten"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C0F] via-[#0B0C0F]/45 to-transparent"
        />

        <div className="relative z-10 flex items-center justify-between text-xs text-[#A8B0BC]">
          <span className="font-mono tracking-wider">{PERSONAL_PROFILE.monogram} · STUDIO PORTRAIT</span>
          <span className="inline-flex items-center gap-1.5 text-[#D4D8E0]">
            <FolderOpen className="h-3.5 w-3.5 text-[#3B82F6]" />
            {folderLabel || 'Abhishek photographs portfolio'}
          </span>
        </div>

        <div className="relative z-10 my-auto flex flex-col items-center py-6 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-[#1A1D25]/80 font-display text-2xl font-semibold tracking-tight text-[#F5F3EE] shadow-2xl backdrop-blur-sm">
            {PERSONAL_PROFILE.monogram}
          </div>
          <p className="mt-4 font-display text-lg font-semibold text-[#F5F3EE]">{title}</p>
          {subtitle && <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#A8B0BC]">{subtitle}</p>}
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t studio-hairline pt-4">
          <span className="text-xs text-[#A8B0BC]">Folder: {folderLabel || 'Photographs'}</span>
          {allowLocalPreview && (
            <>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#1A1D25] px-3 py-1.5 text-xs font-medium text-[#F5F3EE] transition-colors hover:border-[#3B82F6] hover:text-white focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
              >
                <Upload className="h-3.5 w-3.5 text-[#3B82F6]" />
                Upload Photo
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                aria-label={`Upload photograph for ${title}`}
              />
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex flex-col justify-between overflow-hidden bg-[#13151B] p-5 ${className}`}
    >
      {/* Subtle geometric studio backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background: `radial-gradient(circle at 80% 18%, ${accentColor}26, transparent 55%), linear-gradient(155deg, #171A22 0%, #0D0F13 100%)`,
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 studio-grid-bg opacity-60" />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border studio-hairline bg-[#0B0C0F]/80">
          {renderIcon()}
        </div>
        {folderLabel && (
          <span className="truncate text-right font-mono text-[11px] text-[#A8B0BC]">{folderLabel}</span>
        )}
      </div>

      <div className="relative z-10 mt-auto pt-6">
        <p className="font-display text-base font-semibold leading-snug text-[#F5F3EE]">{title}</p>
        {subtitle && <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#A8B0BC]">{subtitle}</p>}
      </div>
    </div>
  );
}
