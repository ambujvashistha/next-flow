import { Search, FileImage, Heart, Image as Img, Video, Type, Sparkles, Box, PersonStanding, Upload, PanelRight, Plus } from "lucide-react";

const tools = [
  { label: "Image", icon: <Img size={16} />, count: 0 },
  { label: "Video", icon: <Video size={16} />, count: 0 },
  { label: "Edited", icon: <Type size={16} />, count: 0 },
  { label: "Enhanced", icon: <Sparkles size={16} />, count: 0 },
  { label: "3D Object", icon: <Box size={16} />, count: 0 },
  { label: "Motion Transfer", icon: <PersonStanding size={16} />, count: 0 },
  { label: "Uploaded", icon: <Upload size={16} />, count: 0 },
];

export default function AssetsPage() {
  return (
    <div className="flex h-screen">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 rounded-lg bg-neutral-800 flex items-center justify-center mb-4">
          <FileImage size={22} className="text-white/70" />
        </div>
        <div className="text-lg font-medium">No assets yet</div>
        <p className="text-sm text-white/50 mt-1">Your generations will appear here.<br />Get started by generating images.</p>
        <button className="mt-5 bg-white text-black rounded-full px-5 py-2 text-sm font-medium">Generate images</button>
      </div>

      <aside className="w-[280px] border-l border-white/5 p-4 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-white/40" />
            <input placeholder="Search assets..." className="w-full bg-neutral-900 rounded-md pl-8 pr-3 py-1.5 text-sm placeholder:text-white/40 focus:outline-none" />
          </div>
          <button className="ml-2 p-1.5 rounded-md hover:bg-white/5"><PanelRight size={16} /></button>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-blue-600 text-white">
            <div className="flex items-center gap-2 text-sm"><Img size={16} /> All</div>
            <span className="text-xs bg-black/30 rounded px-1.5">0</span>
          </div>
          <div className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 text-white/80">
            <div className="flex items-center gap-2 text-sm"><Heart size={16} /> Favorites</div>
            <span className="text-xs bg-white/10 rounded px-1.5">0</span>
          </div>
        </div>

        <div className="mt-5 mb-2 px-3 text-[11px] uppercase tracking-wider text-white/40">Tools</div>
        <div className="space-y-1">
          {tools.map(t => (
            <div key={t.label} className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 text-white/80">
              <div className="flex items-center gap-2 text-sm">{t.icon} {t.label}</div>
              <span className="text-xs bg-white/10 rounded px-1.5">{t.count}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between px-3">
          <div className="text-[11px] uppercase tracking-wider text-white/40">Folders</div>
          <button className="text-white/60 hover:text-white"><Plus size={14} /></button>
        </div>
      </aside>
    </div>
  );
}
