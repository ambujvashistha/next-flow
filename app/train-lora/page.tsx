import { ArrowRight } from "lucide-react";

export default function TrainLoraPage() {
  return (
    <div className="p-8">
      <section className="relative rounded-2xl overflow-hidden h-[260px] bg-neutral-900 grid grid-cols-1 md:grid-cols-2">
        <div className="p-8 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-red-400 via-yellow-400 to-blue-500" />
            <h1 className="text-3xl font-semibold">Train Lora</h1>
          </div>
          <p className="text-sm text-white/60 max-w-md mb-5">
            Teach a model to generate specific styles, faces, or products. Upload images of the same subject and let Krea analyze the content over a few minutes. Load your Loras in the image and video models to use them.
          </p>
          <button className="self-start flex items-center gap-2 bg-white text-black rounded-full px-4 py-2 text-sm font-medium hover:opacity-90">
            Train new Lora <ArrowRight size={16} />
          </button>
        </div>
        <div className="grid grid-cols-4 gap-1 p-2">
          {["from-amber-200 to-amber-500","from-rose-200 to-rose-500","from-zinc-300 to-zinc-700","from-yellow-300 to-orange-600"].map((g,i)=>(
            <div key={i} className={`bg-gradient-to-br ${g} rounded-md`} />
          ))}
        </div>
      </section>

      <div className="mt-16 flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-400 via-yellow-400 to-blue-500 mb-4" />
        <div className="text-lg font-medium">No LoRAs yet</div>
        <p className="text-sm text-white/50 max-w-sm mt-1">
          Loras are customized models. Upload images of the same object, face, or style, to teach models how to reproduce them.
        </p>
        <button className="mt-5 bg-white text-black rounded-full px-5 py-2 text-sm font-medium">Train Lora</button>
        <button className="mt-3 text-sm text-white/60 hover:text-white">Learn More</button>
      </div>
    </div>
  );
}
