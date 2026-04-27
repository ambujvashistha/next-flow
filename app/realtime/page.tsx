import { Bookmark, MousePointer2, Pencil, Eraser, Image as Img, Settings, Save, Mic, Folder } from "lucide-react";

export default function RealtimePage() {
  return (
    <div className="min-h-screen p-4 flex flex-col">
      <div className="flex-1 grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-neutral-300 flex items-center justify-center">
          <div className="text-neutral-700 text-sm">draw canvas</div>
        </div>
        <div className="rounded-xl bg-neutral-900 flex items-center justify-center">
          <div className="text-white/40 text-sm">realtime preview</div>
        </div>
      </div>

      <div className="flex items-center justify-center mt-4">
        <div className="bg-neutral-900 rounded-full px-3 py-2 flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-white/5"><MousePointer2 size={16} /></button>
          <button className="p-2 rounded-full bg-red-500"><Pencil size={16} /></button>
          <button className="p-2 rounded-full hover:bg-white/5"><Eraser size={16} /></button>
          <button className="p-2 rounded-full hover:bg-white/5"><Img size={16} /></button>
          <button className="p-2 rounded-full hover:bg-white/5"><Folder size={16} /></button>
          <button className="p-2 rounded-full hover:bg-white/5"><Settings size={16} /></button>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2 text-xs text-white/50">
          <span>API</span><span>Tool</span><span className="text-white/40">Rendering free usage 80%</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="bg-neutral-800 rounded-full px-3 py-1.5 text-xs">Realtime Edit</button>
          <button className="bg-neutral-800 rounded-full px-3 py-1.5 text-xs">Draw</button>
          <button className="bg-neutral-800 rounded-full px-3 py-1.5 text-xs">Examples</button>
          <button className="bg-neutral-800 rounded-full px-3 py-1.5 text-xs">Seed</button>
        </div>
        <div className="flex items-center gap-2">
          <button className="bg-neutral-800 rounded-full px-3 py-1.5 text-xs">Model</button>
          <button className="bg-neutral-800 rounded-full px-3 py-1.5 text-xs">Upscale</button>
          <button className="bg-neutral-800 rounded-full px-3 py-1.5 text-xs flex items-center gap-1"><Mic size={12} /> Record</button>
          <button className="bg-white text-black rounded-full px-3 py-1.5 text-xs flex items-center gap-1"><Save size={12} /> Save</button>
        </div>
      </div>
    </div>
  );
}
