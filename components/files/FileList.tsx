"use client";

import { useState } from "react";
import { FileItem } from "@/types";
import FileCard from "./FileCard";
import FileContextMenu from "./FileContextMenu";
import RenameModal from "../modals/RenameModal";
import DeleteModal from "../modals/DeleteModal";
import ShareModal from "../modals/ShareModal";
import FileViewerModal from "../modals/FileViewerModal";
import { FileSearch } from "lucide-react";
import api from "@/lib/api";

interface FileListProps {
  files: FileItem[];
  onRefresh: () => void;
}

export default function FileList({ files, onRefresh }: FileListProps) {
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const [showMenu, setShowMenu] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  const handleMenuClick = (file: FileItem) => {
    setSelectedFile(file);
    // Position menu near cursor
    const event = window.event as MouseEvent;
    setMenuPosition({ x: event.clientX, y: event.clientY });
    setShowMenu(true);
  };

  const handleDownload = async () => {
    if (!selectedFile) return;

    try {
      const response = await api.get(`/files/${selectedFile._id}/download`);
      const url = response.data.data.url;

      // Open download URL
      window.open(url, "_blank");
    } catch (error: any) {
      alert(error.response?.data?.error || "Failed to download file");
    }
  };

  if (files.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <FileSearch className="w-16 h-16 mb-4" />
        <p className="text-lg">No files yet</p>
        <p className="text-sm">Upload your first file to get started</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {files.map((file) => (
          <FileCard key={file._id} file={file} onMenuClick={handleMenuClick} />
        ))}
      </div>

      {showMenu && selectedFile && (
        <FileContextMenu
          file={selectedFile}
          position={menuPosition}
          onClose={() => setShowMenu(false)}
          onView={() => {
            setShowMenu(false);
            setShowViewModal(true);
          }}
          onDownload={handleDownload}
          onRename={() => {
            setShowMenu(false);
            setShowRenameModal(true);
          }}
          onShare={() => {
            setShowMenu(false);
            setShowShareModal(true);
          }}
          onDelete={() => {
            setShowMenu(false);
            setShowDeleteModal(true);
          }}
        />
      )}

      {selectedFile && (
        <>
          <FileViewerModal
            file={selectedFile}
            isOpen={showViewModal}
            onClose={() => setShowViewModal(false)}
          />
          <RenameModal
            file={selectedFile}
            isOpen={showRenameModal}
            onClose={() => setShowRenameModal(false)}
            onSuccess={onRefresh}
          />
          <DeleteModal
            file={selectedFile}
            isOpen={showDeleteModal}
            onClose={() => setShowDeleteModal(false)}
            onSuccess={onRefresh}
          />
          <ShareModal
            file={selectedFile}
            isOpen={showShareModal}
            onClose={() => setShowShareModal(false)}
            onSuccess={onRefresh}
          />
        </>
      )}
    </>
  );
}
