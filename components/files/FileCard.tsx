"use client";

import { FileItem } from "@/types";
import {
  formatFileSize,
  formatRelativeTime,
  getFileIconType,
} from "@/lib/utils";
import { MoreVertical, Users } from "lucide-react";
import FileIcon from "./FileIcon";

interface FileCardProps {
  file: FileItem;
  onMenuClick: (file: FileItem) => void;
}

export default function FileCard({ file, onMenuClick }: FileCardProps) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-4 hover:bg-gray-750 hover:border-blue-500/50 transition-all duration-200 group relative">
      <div className="flex items-start gap-3">
        {/* File Icon */}
        <div className="flex-shrink-0 mt-0.5">
          <FileIcon type={getFileIconType(file.mimeType)} />
        </div>

        {/* File Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-white font-medium truncate leading-tight">
              {file.filename}
            </h3>
            <button
              onClick={() => onMenuClick(file)}
              className="flex-shrink-0 p-1.5 hover:bg-gray-700 rounded-lg transition-colors opacity-0 group-hover:opacity-100 -mt-1"
              aria-label="File options"
            >
              <MoreVertical className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <div className="flex items-center gap-2 mt-1.5 text-sm text-gray-400">
            <span>{formatFileSize(file.size)}</span>
            <span className="text-gray-600">•</span>
            <span>{formatRelativeTime(file.createdAt)}</span>
          </div>

          {/* Shared Info */}
          {file.sharedWith && file.sharedWith.length > 0 && (
            <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-gray-700">
              <Users className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <span className="text-xs text-gray-400">
                Shared with {file.sharedWith.length}{" "}
                {file.sharedWith.length === 1 ? "person" : "people"}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
