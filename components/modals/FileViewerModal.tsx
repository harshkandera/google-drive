"use client";

import { FileItem } from "@/types";
import { X, Download, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import api from "@/lib/api";

interface FileViewerModalProps {
  file: FileItem;
  isOpen: boolean;
  onClose: () => void;
}

export default function FileViewerModal({
  file,
  isOpen,
  onClose,
}: FileViewerModalProps) {
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && file) {
      fetchFileUrl();
    }
  }, [isOpen, file]);

  const fetchFileUrl = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(`/files/${file._id}/download`);
      setFileUrl(response.data.data.url);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to load file");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (fileUrl) {
      window.open(fileUrl, "_blank");
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const isImage = file.mimeType.startsWith("image/");
  const isPDF = file.mimeType === "application/pdf";
  const isVideo = file.mimeType.startsWith("video/");
  const isAudio = file.mimeType.startsWith("audio/");
  const isText =
    file.mimeType.startsWith("text/") ||
    ["application/json", "application/javascript"].includes(file.mimeType);

  const canPreview = isImage || isPDF || isVideo || isAudio || isText;

  return (
    <div
      className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="relative w-full h-full max-w-7xl max-h-[90vh] m-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent p-4 z-10">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-white font-semibold text-lg truncate">
                {file.filename}
              </h2>
              <p className="text-gray-400 text-sm">
                {file.size ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : ""}
              </p>
            </div>
            <div className="flex items-center gap-2 ml-4">
              <button
                onClick={handleDownload}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                title="Download"
              >
                <Download className="w-5 h-5 text-white" />
              </button>
              {fileUrl && (
                <button
                  onClick={() => window.open(fileUrl, "_blank")}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  title="Open in new tab"
                >
                  <ExternalLink className="w-5 h-5 text-white" />
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                title="Close (Esc)"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="w-full h-full flex items-center justify-center p-4">
          {loading && (
            <div className="text-white text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
              <p>Loading preview...</p>
            </div>
          )}

          {error && (
            <div className="text-center">
              <div className="text-red-400 text-lg mb-4">{error}</div>
              <button
                onClick={fetchFileUrl}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Retry
              </button>
            </div>
          )}

          {!loading && !error && fileUrl && (
            <>
              {isImage && (
                <img
                  src={fileUrl}
                  alt={file.filename}
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
              )}

              {isPDF && (
                <iframe
                  src={fileUrl}
                  className="w-full h-full rounded-lg bg-white"
                  title={file.filename}
                />
              )}

              {isVideo && (
                <video
                  src={fileUrl}
                  controls
                  className="max-w-full max-h-full rounded-lg"
                  autoPlay
                >
                  Your browser does not support the video tag.
                </video>
              )}

              {isAudio && (
                <div className="bg-gray-800 p-8 rounded-xl">
                  <div className="text-white text-center mb-6">
                    <div className="text-6xl mb-4">🎵</div>
                    <h3 className="text-xl font-semibold mb-2">
                      {file.filename}
                    </h3>
                  </div>
                  <audio src={fileUrl} controls className="w-full">
                    Your browser does not support the audio tag.
                  </audio>
                </div>
              )}

              {isText && (
                <div className="w-full h-full bg-gray-900 rounded-lg overflow-auto">
                  <iframe
                    src={fileUrl}
                    className="w-full h-full"
                    title={file.filename}
                  />
                </div>
              )}

              {!canPreview && (
                <div className="text-center">
                  <div className="text-6xl mb-6">📄</div>
                  <h3 className="text-white text-xl font-semibold mb-2">
                    Preview not available
                  </h3>
                  <p className="text-gray-400 mb-6">
                    This file type cannot be previewed in the browser
                  </p>
                  <button
                    onClick={handleDownload}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors inline-flex items-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Download File
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
