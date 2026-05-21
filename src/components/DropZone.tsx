"use client";

import { useRef, useState, DragEvent, ChangeEvent } from "react";

interface DropZoneProps {
  onFileSelect: (file: File) => void;
}

const ACCEPTED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 5 * 1024 * 1024;

export default function DropZone({ onFileSelect }: DropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function validate(file: File): string | null {
    if (!ACCEPTED_TYPES.has(file.type)) {
      return "Only JPG, PNG, and WebP images are accepted.";
    }
    if (file.size > MAX_BYTES) {
      return "File must be under 5 MB.";
    }
    return null;
  }

  function handleFile(file: File) {
    const msg = validate(file);
    if (msg) {
      setError(msg);
      return;
    }
    setError(null);
    onFileSelect(file);
  }

  function onDragOver(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(true);
  }

  function onDragLeave(e: DragEvent<HTMLDivElement>) {
    // Only clear when leaving the zone itself, not a child element
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragging(false);
    }
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function onInputChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    // Reset so the same file can be re-selected after an error
    e.target.value = "";
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        role="button"
        tabIndex={0}
        aria-label="Drop image or click to upload"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={[
          "flex flex-col items-center justify-center gap-3",
          "w-full max-w-md min-h-48 rounded-[12px] cursor-pointer",
          "border-2 border-dashed transition-colors duration-200",
          "select-none outline-none",
          "focus-visible:ring-2 focus-visible:ring-[#5645d4] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#111111]",
          isDragging
            ? "border-[#5645d4] bg-[#e6e0f5]/40 dark:bg-[#1e1a30]/60"
            : "border-[#e5e3df] dark:border-[#2a2827] bg-[#fafaf9] dark:bg-[#161616] hover:border-[#c8c4be] dark:hover:border-[#3a3835] hover:bg-[#f6f5f4] dark:hover:bg-[#1a1a1a]",
        ].join(" ")}
      >
        {/* Upload icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`w-10 h-10 transition-colors duration-200 ${
            isDragging ? "text-[#5645d4]" : "text-[#a4a097] dark:text-[#5d5a57]"
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"
          />
        </svg>

        <div className="text-center px-4">
          <p
            className={`text-sm font-medium transition-colors duration-200 ${
              isDragging ? "text-[#5645d4]" : "text-[#37352f] dark:text-[#e0dedb]"
            }`}
          >
            Drop your art image here or click to upload
          </p>
          <p className="mt-1 text-xs text-[#a4a097] dark:text-[#5d5a57]">JPG, PNG, WebP — max 5 MB</p>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-sm text-[#e03131]">
          {error}
        </p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={onInputChange}
      />
    </div>
  );
}
