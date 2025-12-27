"use client";

import { FileItem } from "@/types";
import api from "@/lib/api";
import { X, AlertTriangle } from "lucide-react";
import { useState } from "react";

interface DeleteModalProps {
  file: FileItem;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function DeleteModal({
  file,
  isOpen,
  onClose,
  onSuccess,
}: DeleteModalProps) {
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleDelete = async () => {
    setLoading(true);
    try {
      await api.delete(`/files/${file._id}`);
      onSuccess();
      onClose();
    } catch (error: any) {
      alert(error.response?.data?.error || "Failed to delete file");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full border border-gray-700">
        <div className="flex items-start gap-4 mb-4">
          <div className="p-3 bg-red-500/10 rounded-lg">
            <AlertTriangle className="w-6 h-6 text-red-400" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-white mb-2">
              Delete File
            </h2>
            <p className="text-gray-400">
              Are you sure you want to delete{" "}
              <span className="text-white font-medium">{file.filename}</span>?
              This action cannot be undone.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-600/50 text-white rounded-lg transition-colors"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
