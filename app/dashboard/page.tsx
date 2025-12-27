"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FileItem } from "@/types";
import api from "@/lib/api";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import FileList from "@/components/files/FileList";
import UploadButton from "@/components/files/UploadButton";
import { Filter } from "lucide-react";

export default function DashboardPage() {
  
  const router = useRouter();

  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showUpload, setShowUpload] = useState(false);

const fetchFiles = async () => {
  try {
    console.log("API BASE URL:", process.env.NEXT_PUBLIC_API_URL);

    const url = searchQuery
      ? `/files/search?q=${searchQuery}`
      : "/files";

    console.log("Calling:", process.env.NEXT_PUBLIC_API_URL + url);

    const response = await api.get(url);
    setFiles(response.data.data);
  } catch (error: any) {
    console.log("AXIOS ERROR FULL:", error);
    console.log("MESSAGE:", error.message);
    console.log("CODE:", error.code);
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchFiles();
  }, [searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleUploadComplete = () => {
    fetchFiles();
    setShowUpload(false);
  };

  return (
    <div className="flex h-screen bg-gray-950">
      <Sidebar onNewFile={() => setShowUpload(!showUpload)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onSearch={handleSearch} />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-white mb-1">My Drive</h1>
                <p className="text-gray-400">
                  {files.length} {files.length === 1 ? "file" : "files"}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <UploadButton onUploadComplete={handleUploadComplete} />
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
              </div>
            ) : (
              <FileList files={files} onRefresh={fetchFiles} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
