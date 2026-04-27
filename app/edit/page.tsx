import { Upload, FileImage } from "lucide-react";

export default function EditPage() {
  return (
    <div className="p-6 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-neutral-900 rounded-2xl p-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <div className="absolute -rotate-12 w-24 h-32 rounded-lg bg-gradient-to-br from-orange-400 to-rose-500" />
            <div className="absolute rotate-6 w-24 h-32 rounded-lg bg-gradient-to-br from-emerald-400 to-blue-500 translate-x-3" />
          </div>
        </div>
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-purple-500 flex items-center justify-center font-bold">A</div>
          <h2 className="text-3xl font-semibold">Edit</h2>
          <span className="text-[10px] bg-blue-500 text-white px-2 py-0.5 rounded-full">New</span>
        </div>
        <p className="text-sm text-white/60 mb-5">Rearrange objects in your scene, blend objects from multiple images, place characters, or expand edges.</p>
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-blue-600 hover:bg-blue-500 rounded-lg py-2.5 text-sm font-medium flex items-center justify-center gap-2"><Upload size={14} /> Upload image</button>
          <button className="bg-neutral-800 hover:bg-neutral-700 rounded-lg py-2.5 text-sm font-medium flex items-center justify-center gap-2"><FileImage size={14} /> Select asset</button>
        </div>
      </div>
    </div>
  );
}
