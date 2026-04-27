import { Upload, FileImage, ChevronDown } from "lucide-react";

export default function EnhancerPage() {
  return (
    <div className="p-6">
      <div className="text-sm text-white/70 mb-6 flex items-center gap-2">
        Model <span className="font-medium text-white">Krea Enhance</span> <ChevronDown size={14} />
      </div>

      <div className="flex items-center justify-center mt-10">
        <div className="w-full max-w-md bg-neutral-900 rounded-2xl p-6">
          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br from-neutral-700 to-neutral-900 mb-6 flex items-center justify-center">
            <div className="text-white/40 text-xs">preview</div>
          </div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center">✨</div>
            <h2 className="text-3xl font-semibold">Enhancer</h2>
          </div>
          <p className="text-sm text-white/60 mb-5">Upscale images up to 22K or videos up to 8K resolution, and add new details.</p>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-blue-600 hover:bg-blue-500 rounded-lg py-2.5 text-sm font-medium flex items-center justify-center gap-2"><Upload size={14} /> Upload</button>
            <button className="bg-neutral-800 hover:bg-neutral-700 rounded-lg py-2.5 text-sm font-medium flex items-center justify-center gap-2"><FileImage size={14} /> Select asset</button>
          </div>
          <div className="text-center text-[11px] text-white/40 mt-3">Max 75MB / 10 seconds</div>
        </div>
      </div>
    </div>
  );
}
