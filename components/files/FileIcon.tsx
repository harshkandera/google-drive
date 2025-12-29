"use client";

import {
  FileImage,
  FileVideo,
  FileAudio,
  FileText,
  FileSpreadsheet,
  FileCode,
  Archive,
  File,
} from "lucide-react";

interface FileIconProps {
  type: string;
  className?: string;
}

export default function FileIcon({
  type,
  className = "w-10 h-10",
}: FileIconProps) {
  
  const iconClass = `${className} text-blue-400`;

  switch (type) {
    case "image":
      return <FileImage className={iconClass} />;
    case "video":
      return <FileVideo className={iconClass} />;
    case "audio":
      return <FileAudio className={iconClass} />;
    case "pdf":
      return <FileText className={`${className} text-red-400`} />;
    case "document":
      return <FileText className={`${className} text-blue-500`} />;
    case "spreadsheet":
      return <FileSpreadsheet className={`${className} text-green-400`} />;
    case "presentation":
      return <FileCode className={`${className} text-orange-400`} />;
    case "archive":
      return <Archive className={`${className} text-purple-400`} />;
    case "text":
      return <FileText className={iconClass} />;
    default:
      return <File className={`${className} text-gray-400`} />;
  }
}
