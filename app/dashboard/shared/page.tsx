"use client";

import { useEffect, useState } from "react";
import { FileItem } from "@/types";
import api from "@/lib/api";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import FileList from "@/components/files/FileList";
import { Users } from "lucide-react";

export default function SharedPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSharedFiles = async () => {
    try {

      const response = await api.get("/files/shared");

      setFiles(response.data.data);
      
    } catch (error) {
      console.error("Error fetching shared files:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSharedFiles();
  }, []);

  return (
    <div className="flex h-screen bg-gray-950">
      <Sidebar onNewFile={() => {}} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onSearch={() => {}} />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-6">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-8 h-8 text-blue-400" />
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Shared with me
                </h1>
                <p className="text-gray-400">
                  {files.length} {files.length === 1 ? "file" : "files"} shared
                  with you
                </p>
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
              </div>
            ) : (
              <FileList files={files} onRefresh={fetchSharedFiles} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
