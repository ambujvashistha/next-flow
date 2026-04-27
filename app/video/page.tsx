import { Plus, Video } from "lucide-react";

export default function VideoPage() {
  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
            <Video size={24} />
          </div>
          <h1 className="text-5xl font-semibold">Video</h1>
        </div>

        <div className="w-full max-w-3xl bg-neutral-900 rounded-2xl p-4">
          <input
            placeholder="Describe your video..."
            className="w-full bg-transparent text-base placeholder:text-white/40 focus:outline-none mb-3"
          />
          <div className="flex items-center gap-2 flex-wrap">
            <button className="bg-neutral-800 text-sm rounded-full px-3 py-1.5">Hailuo 2.3 Fast</button>
            <button className="bg-neutral-800 text-sm rounded-full px-3 py-1.5">+ Start frame</button>
            <button className="bg-neutral-800 text-sm rounded-full px-3 py-1.5">▢ 16:9</button>
            <button className="bg-neutral-800 text-sm rounded-full px-3 py-1.5">⚙ 5s</button>
            <div className="ml-auto">
              <button className="w-9 h-9 rounded-full bg-neutral-700 flex items-center justify-center"><Plus size={18} /></button>
            </div>
          </div>
        </div>
      </div>

      <aside className="hidden lg:block w-[340px] border-l border-white/5 p-4 overflow-y-auto h-screen">
        <button className="text-sm text-white/80 mb-3">Click to view all models ⌄</button>
        <div className="rounded-2xl bg-neutral-900 p-4 space-y-5">
          {[
            { name: "Seedance 2.0", desc: "Flagship video model with native audio, references, and frame animation.", tags: ["Start","End","References"], price: "~1200" },
            { name: "Seedance 2.0 Fast", desc: "Faster Seedance 2 with native audio, references, and frame animation.", tags: ["Start","End","References"], price: "~950" },
            { name: "Veo 3.1 Lite", desc: "Faster, affordable Veo 3.1.", tags: ["Start"], price: "~200" },
            { name: "Hailuo 2.3 Fast", desc: "Cheapest medium-quality model.", tags: ["Start"], price: "~150", active: true },
            { name: "Wan 2.1", desc: "Fastest low-quality model with LoRA.", tags: ["Start","End","Lora"], price: "~250" },
          ].map(m => (
            <div key={m.name} className={`rounded-xl ${m.active ? "bg-neutral-800" : ""} p-3`}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-medium">{m.name}</div>
                  <div className="text-xs text-white/50 mt-1 max-w-[240px]">{m.desc}</div>
                </div>
                <button className="text-white/40">☆</button>
              </div>
              <div className="flex gap-1 mt-2 flex-wrap">
                {m.tags.map(t => <span key={t} className="text-[10px] bg-white/5 rounded px-2 py-0.5">{t}</span>)}
              </div>
              <div className="flex items-center justify-between mt-2 text-xs text-white/60">
                <span>⚡⚡⚡</span><span>💎💎💎</span><span>{m.price}</span>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
