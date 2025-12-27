"use client";

import { Search, Settings, HelpCircle, Grid3x3 } from "lucide-react";
import UserProfileMenu from "./UserProfileMenu";
import Logo from "../../public/logo";

interface HeaderProps {
  onSearch: (query: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  return (
    <header className="bg-gray-900 border-b border-gray-800 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white flex items-center rounded-full justify-center">
            <Logo className="w-6 h-6 text-white"  />
          </div>
          <span className="text-xl font-semibold text-white">Drive</span>
        </div>
      </div>

      <div className="flex-1 max-w-2xl mx-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search in Drive"
            onChange={(e) => onSearch(e.target.value)}
            className="w-full bg-gray-800 text-white pl-12 pr-4 py-3 rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
          <HelpCircle className="w-6 h-6 text-gray-400 hover:text-white" />
        </button>
        <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
          <Settings className="w-6 h-6 text-gray-400 hover:text-white" />
        </button>
        <button className="p-2 hover:bg-gray-800 rounded-full transition-colors">
          <Grid3x3 className="w-6 h-6 text-gray-400 hover:text-white" />
        </button>
        <UserProfileMenu />
      </div>
    </header>
  );
}
