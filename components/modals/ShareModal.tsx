"use client";

import { FileItem } from "@/types";
import api from "@/lib/api";
import { X, Mail } from "lucide-react";
import { useState } from "react";

interface ShareModalProps {
  file: FileItem;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ShareModal({
  file,
  isOpen,
  onClose,
  onSuccess,
}: ShareModalProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleShare = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    try {
      await api.post(`/share/${file._id}/share`, { email: email.trim() });
      setEmail("");
      onSuccess();
      alert(`File shared with ${email}`);
    } catch (error: any) {
      alert(error.response?.data?.error || "Failed to share file");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Share File</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <p className="text-gray-400 mb-4">
          Share <span className="text-white font-medium">{file.filename}</span>{" "}
          with another user
        </p>

        <form onSubmit={handleShare}>
          <div className="relative mb-4">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              className="w-full bg-gray-900 text-white pl-10 pr-4 py-3 rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              autoFocus
            />
          </div>

          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 mb-4">
            <p className="text-sm text-blue-300">
              Shared users can view and download this file, but cannot delete or
              rename it.
            </p>
          </div>

          {file.sharedWith && file.sharedWith.length > 0 && (
            <div className="mb-4">
              <p className="text-sm text-gray-400 mb-2">Shared with:</p>
              <div className="space-y-1">
                {file.sharedWith.map((user: any) => (
                  <div
                    key={user._id}
                    className="text-sm text-gray-300 bg-gray-900 px-3 py-2 rounded-lg"
                  >
                    {user.email}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
            >
              Close
            </button>
            <button
              type="submit"
              disabled={loading || !email.trim()}
              className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 text-white rounded-lg transition-colors"
            >
              {loading ? "Sharing..." : "Share"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
