"use client";

import { FileItem } from "@/types";
import { Download, Pencil, Share2, Trash2, Eye } from "lucide-react";
import { useEffect, useRef } from "react";

interface FileContextMenuProps {
  file: FileItem;
  onClose: () => void;
  onView: () => void;
  onDownload: () => void;
  onRename: () => void;
  onShare: () => void;
  onDelete: () => void;
  position: { x: number; y: number };
}

export default function FileContextMenu({
  file,
  onClose,
  onView,
  onDownload,
  onRename,
  onShare,
  onDelete,
  position,
}: FileContextMenuProps) {
  
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const menuItems = [
    { icon: Eye, label: "View", onClick: onView },
    { icon: Download, label: "Download", onClick: onDownload },
    { divider: true },
    { icon: Pencil, label: "Rename", onClick: onRename },
    { icon: Share2, label: "Share", onClick: onShare },
    { divider: true },
    { icon: Trash2, label: "Move to trash", onClick: onDelete, danger: true },
  ];

  return (
    <div
      ref={menuRef}
      className="fixed bg-gray-800 rounded-lg shadow-2xl border border-gray-700 py-2 min-w-[200px] z-50"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      {menuItems.map((item, index) => {
        if (item.divider) {
          return <div key={index} className="border-t border-gray-700 my-2" />;
        }

        const Icon = item.icon!;
        return (
          <button
            key={index}
            onClick={() => {
              item.onClick!();
              onClose();
            }}
            className={`w-full px-4 py-2 text-left flex items-center gap-3 transition-colors ${
              item.danger
                ? "text-red-400 hover:bg-red-500/10"
                : "text-gray-300 hover:bg-gray-700"
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
