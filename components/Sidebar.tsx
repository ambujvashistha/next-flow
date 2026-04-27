"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Folder,
  PanelLeft,
  MoreHorizontal,
  Plus,
} from "lucide-react";

const main = [
  { href: "/", label: "Home", icon: <Home size={18} /> },
  { href: "/train-lora", label: "Train Lora", emoji: "🎨" },
  { href: "/node-editor", label: "Node Editor", emoji: "🧊" },
  { href: "/assets", label: "Assets", icon: <Folder size={18} className="text-blue-400" /> },
];

const tools = [
  { href: "/image", label: "Image", emoji: "🖼️" },
  { href: "/video", label: "Video", emoji: "🎬" },
  { href: "/enhancer", label: "Enhancer", emoji: "✨" },
  { href: "/nano-banana", label: "Nano Banana", emoji: "🍌" },
  { href: "/realtime", label: "Realtime", emoji: "⚡" },
  { href: "/edit", label: "Edit", emoji: "🅰️" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const isActive = (h: string) => (h === "/" ? pathname === "/" : pathname.startsWith(h));

  return (
    <aside className="w-[248px] shrink-0 bg-black border-r border-white/5 flex flex-col h-screen sticky top-0">
      <div className="px-4 pt-4 pb-2 flex items-center">
        <button className="p-1.5 rounded-md hover:bg-white/5 text-white/70">
          <PanelLeft size={18} />
        </button>
      </div>

      <nav className="px-3 flex-1 overflow-y-auto">
        <ul className="space-y-1">
          {main.map((it) => (
            <li key={it.href}>
              <Link
                href={it.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
                  isActive(it.href) ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/5"
                }`}
              >
                <span className="w-5 h-5 flex items-center justify-center text-base">
                  {it.icon ?? it.emoji}
                </span>
                <span>{it.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-5 mb-2 px-3 text-[11px] uppercase tracking-wider text-white/40">
          Tools
        </div>
        <ul className="space-y-1">
          {tools.map((it) => (
            <li key={it.href}>
              <Link
                href={it.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
                  isActive(it.href) ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/5"
                }`}
              >
                <span className="w-5 h-5 flex items-center justify-center text-base">{it.emoji}</span>
                <span>{it.label}</span>
              </Link>
            </li>
          ))}
          <li>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/50 hover:bg-white/5">
              <span className="w-5 h-5 flex items-center justify-center"><MoreHorizontal size={16} /></span>
              <span>More</span>
            </button>
          </li>
        </ul>

        <div className="mt-5 mb-2 px-3 text-[11px] uppercase tracking-wider text-white/40">
          Sessions
        </div>
        <ul className="space-y-1">
          <li>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/80 hover:bg-white/5">
              <span className="w-5 h-5 flex items-center justify-center bg-white/5 rounded">
                <Plus size={14} />
              </span>
              <span>New Session</span>
            </button>
          </li>
        </ul>
      </nav>

      <div className="p-3 border-t border-white/5 space-y-3">
        <div className="px-1 text-xs text-white/60">Earn 3,000 Credits</div>
        <button className="w-full rounded-lg py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-500 hover:opacity-90">
          Upgrade
        </button>
        <div className="flex items-center gap-2 px-1">
          <div className="w-7 h-7 rounded-md bg-white/10 flex items-center justify-center text-xs">P</div>
          <div className="leading-tight">
            <div className="text-xs text-white/90 truncate max-w-[150px]">paramountbooming...</div>
            <div className="text-[10px] text-white/40">Free</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
