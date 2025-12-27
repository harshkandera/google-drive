"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  Clock,
  Star,
  Trash2,
  HardDrive,
  Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  onNewFile: () => void;
}

export default function Sidebar({ onNewFile }: SidebarProps) {
  const pathname = usePathname();

  const navItems = [
    {
      icon: Home,
      label: "My Drive",
      href: "/dashboard",
      active: pathname === "/dashboard",
    },
    {
      icon: Users,
      label: "Shared with me",
      href: "/dashboard/shared",
      active: pathname === "/dashboard/shared",
    },
    {
      icon: Clock,
      label: "Recent",
      href: "/dashboard/recent",
      active: pathname === "/dashboard/recent",
    },
    {
      icon: Star,
      label: "Starred",
      href: "/dashboard/starred",
      active: pathname === "/dashboard/starred",
    },
    {
      icon: Trash2,
      label: "Trash",
      href: "/dashboard/trash",
      active: pathname === "/dashboard/trash",
    },
  ];

  return (
    <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col h-screen sticky top-0">
      <div className="p-4">
        <button
          onClick={onNewFile}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-xl flex items-center gap-3 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
        >
          <Plus className="w-5 h-5" />
          <span>New</span>
        </button>
      </div>

      <nav className="flex-1 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-4 py-3 rounded-lg transition-colors mb-1",
                item.active
                  ? "bg-blue-600/10 text-blue-400"
                  : "text-gray-300 hover:bg-gray-800"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3 text-gray-400 mb-2">
          <HardDrive className="w-5 h-5" />
          <span className="text-sm">Storage</span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-2 mb-2">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
            style={{ width: "15%" }}
          />
        </div>
        <p className="text-xs text-gray-500">14.12 GB of 15 GB used</p>
        <button className="text-sm text-blue-400 hover:text-blue-300 mt-2 transition-colors">
          Get more storage
        </button>
      </div>
    </aside>
  );
}
