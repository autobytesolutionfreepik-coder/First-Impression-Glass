"use client";

import React, { useState, useRef } from "react";
import { UploadCloud, FileText, Image as ImageIcon, X, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface UploadedFile {
  id: string;
  file: File;
  previewUrl?: string;
}

interface FileDropzoneProps {
  onFilesChange?: (files: File[]) => void;
  maxFiles?: number;
  maxSizeMb?: number;
}

export function FileDropzone({
  onFilesChange,
  maxFiles = 5,
  maxSizeMb = 15,
}: FileDropzoneProps) {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleAddFiles = (newFiles: FileList | File[]) => {
    setErrorMsg(null);
    const added: UploadedFile[] = [];
    let overSize = false;

    Array.from(newFiles).forEach((file) => {
      if (file.size > maxSizeMb * 1024 * 1024) {
        overSize = true;
        return;
      }
      if (files.length + added.length >= maxFiles) return;

      const isImage = file.type.startsWith("image/");
      const previewUrl = isImage ? URL.createObjectURL(file) : undefined;

      added.push({
        id: Math.random().toString(36).substring(2, 9),
        file,
        previewUrl,
      });
    });

    if (overSize) {
      setErrorMsg(`Some files exceeded the maximum size limit of ${maxSizeMb}MB.`);
    }

    const updated = [...files, ...added];
    setFiles(updated);
    if (onFilesChange) {
      onFilesChange(updated.map((u) => u.file));
    }
  };

  const removeFile = (id: string) => {
    const fileToRemove = files.find((f) => f.id === id);
    if (fileToRemove?.previewUrl) {
      URL.revokeObjectURL(fileToRemove.previewUrl);
    }
    const updated = files.filter((f) => f.id !== id);
    setFiles(updated);
    if (onFilesChange) {
      onFilesChange(updated.map((u) => u.file));
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleAddFiles(e.dataTransfer.files);
    }
  };

  return (
    <div className="space-y-4">
      {/* Drop Area */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={cn(
          "border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition duration-200 flex flex-col items-center justify-center space-y-3",
          isDragOver
            ? "border-brand-champagne bg-brand-champagne/10 scale-[1.01]"
            : "border-brand-border bg-white/60 hover:bg-white hover:border-brand-slate/30"
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,.pdf,.dwg,.dxf"
          onChange={(e) => e.target.files && handleAddFiles(e.target.files)}
          className="hidden"
        />

        <div className="w-12 h-12 rounded-full bg-brand-stone text-brand-slate flex items-center justify-center border border-brand-border">
          <UploadCloud className="w-6 h-6 text-brand-champagne" />
        </div>

        <div>
          <p className="text-xs sm:text-sm font-semibold text-brand-slate">
            Drag & drop architectural drawings, photos or blueprints
          </p>
          <p className="text-[11px] text-brand-slate/60 mt-0.5">
            Supports JPG, PNG, PDF, DWG (Max {maxFiles} files, up to {maxSizeMb}MB each)
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="flex items-center space-x-2 text-xs text-rose-600 bg-rose-50 p-2.5 rounded-lg border border-rose-200">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* File Previews List */}
      {files.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {files.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-brand-border shadow-sm text-xs"
            >
              <div className="flex items-center space-x-3 truncate">
                {item.previewUrl ? (
                  <img
                    src={item.previewUrl}
                    alt={item.file.name}
                    className="w-10 h-10 rounded object-cover border border-brand-border shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded bg-brand-stone text-brand-slate flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-brand-champagne" />
                  </div>
                )}
                <div className="truncate">
                  <p className="font-medium text-brand-slate truncate">
                    {item.file.name}
                  </p>
                  <p className="text-[10px] text-brand-slate/60">
                    {(item.file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(item.id);
                }}
                className="p-1 rounded-full text-brand-slate/60 hover:text-rose-600 hover:bg-rose-50 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
