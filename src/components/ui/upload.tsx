'use client';

import * as React from 'react';
import { UploadCloud, FileText, ImageIcon, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * UI-only file slot: click to pick a file, shows name/size (and an image
 * preview when the file is an image). Nothing is uploaded — Phase 2 wires
 * these to the storage API; for now the chosen file lives in local state.
 */
export function UploadSlot({
  label,
  hint,
  accept,
  preview = false,
  className,
}: {
  label: string;
  hint?: string;
  accept?: string;
  /** Show an image thumbnail for picked image files. */
  preview?: boolean;
  className?: string;
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [file, setFile] = React.useState<File | null>(null);
  const [url, setUrl] = React.useState<string | null>(null);

  const pick = (f: File | null) => {
    setFile(f);
    setUrl((old) => {
      if (old) URL.revokeObjectURL(old);
      return f && preview && f.type.startsWith('image/') ? URL.createObjectURL(f) : null;
    });
  };
  React.useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url]);

  const Icon = accept?.includes('image') ? ImageIcon : FileText;

  return (
    <div className={cn('space-y-2', className)}>
      <span className="text-sm font-medium">{label}</span>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => pick(e.target.files?.[0] ?? null)}
      />
      {file ? (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-3">
          {url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url} alt="" className="size-12 shrink-0 rounded-lg object-cover" />
          ) : (
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-emerald-500/15 text-emerald-600">
              <Check className="size-5" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{file.name}</p>
            <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(0)} KB</p>
          </div>
          <button
            type="button"
            aria-label={`Remove ${label}`}
            onClick={() => pick(null)}
            className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-red-500"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full items-center gap-3 rounded-xl border border-dashed border-border p-3 text-left transition-colors hover:border-brand hover:bg-brand/5"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
            <Icon className="size-5" />
          </span>
          <span className="min-w-0">
            <span className="flex items-center gap-1.5 text-sm font-medium">
              <UploadCloud className="size-3.5 text-brand" /> Choose file
            </span>
            {hint && <span className="block text-xs text-muted-foreground">{hint}</span>}
          </span>
        </button>
      )}
    </div>
  );
}
