import { ChevronLeft, ChevronRight, Image as ImageIcon, Video, Sparkles, Zap } from "lucide-react";

const cards = [
  { title: "Generate Image", bg: "bg-gradient-to-br from-yellow-300 to-orange-400", icon: <ImageIcon size={28} />, badge: "Click here to open the image tool" },
  { title: "Generate Video", bg: "bg-black", icon: <Video size={28} className="text-orange-400" /> },
  { title: "Upscale & Enhance", bg: "bg-neutral-800", icon: <Sparkles size={28} className="text-white" /> },
  { title: "Realtime", bg: "bg-neutral-700", icon: <Zap size={28} className="text-blue-400" /> },
];

export default function HomePage() {
  return (
    <div className="p-8">
      <section className="relative rounded-2xl overflow-hidden h-[260px] bg-gradient-to-br from-neutral-700 via-neutral-800 to-neutral-900 flex items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-semibold text-white/90">Start by generating a free image</h1>
      </section>

      <div className="flex justify-end gap-2 mt-3">
        <button className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/70"><ChevronLeft size={16} /></button>
        <button className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/70"><ChevronRight size={16} /></button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        {cards.map((c, i) => (
          <div key={i} className="space-y-2">
            <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden ${c.bg} flex items-center justify-center`}>
              {i === 0 && (
                <div className="absolute top-2 left-2 z-10 bg-blue-500 text-white text-[11px] font-medium px-2 py-1 rounded-md">
                  • {c.badge}
                </div>
              )}
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                {c.icon}
              </div>
            </div>
            <div className="text-sm text-white/90 px-1">{c.title}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl bg-gradient-to-r from-neutral-900 to-neutral-800 p-6 flex items-center justify-between">
        <div className="text-sm text-white/70 space-y-1">
          <div>Upscale images & videos to 22K</div>
          <div>Lora fine-tuning</div>
          <div>Access all 150+ models</div>
          <div>Ultra fast & no throttling</div>
        </div>
        <div className="text-4xl font-semibold">Try <span className="text-blue-400">Max</span></div>
        <div className="flex -space-x-3">
          {["bg-purple-500","bg-blue-500","bg-orange-500","bg-pink-500","bg-green-500"].map((c,i)=>(
            <div key={i} className={`w-10 h-10 rounded-lg ${c} border-2 border-black`} />
          ))}
        </div>
      </div>
    </div>
  );
}
