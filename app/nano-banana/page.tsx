import { Plus } from "lucide-react";

export default function NanoBananaPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-yellow-400 flex items-center justify-center text-2xl">🍌</div>
        <h1 className="text-5xl font-semibold">Nano Banana Pro</h1>
      </div>

      <div className="w-full max-w-3xl bg-neutral-900 rounded-2xl p-4">
        <input
          placeholder="Ask Nano Banana to generate anything or upload an image to edit it..."
          className="w-full bg-transparent text-base placeholder:text-white/40 focus:outline-none mb-3"
        />
        <div className="flex items-center gap-2 flex-wrap">
          <button className="bg-neutral-800 text-sm rounded-full px-3 py-1.5">Nano Banana Pro</button>
          <button className="bg-neutral-800 text-sm rounded-full px-3 py-1.5">+ Add images</button>
          <button className="bg-neutral-800 text-sm rounded-full px-3 py-1.5">▢ 1:1</button>
          <button className="bg-neutral-800 text-sm rounded-full px-3 py-1.5">💎 1K</button>
          <button className="bg-neutral-800 text-sm rounded-full px-3 py-1.5">📝 Context</button>
          <button className="bg-neutral-800 text-sm rounded-full px-3 py-1.5">@ Elements</button>
          <div className="ml-auto">
            <button className="w-9 h-9 rounded-full bg-neutral-700 flex items-center justify-center"><Plus size={18} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
