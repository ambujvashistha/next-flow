import { ArrowRight } from "lucide-react";

const tabs = ["Projects", "Apps", "Examples", "Templates"];

export default function NodeEditorPage() {
  return (
    <div className="p-8">
      <section className="relative rounded-2xl overflow-hidden h-[260px] bg-neutral-900 flex items-center">
        <div className="p-8 max-w-md">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-blue-500 flex items-center justify-center">🧊</div>
            <h1 className="text-3xl font-semibold">Node Editor</h1>
          </div>
          <p className="text-sm text-white/60 mb-5">
            Nodes is the most powerful way to operate Krea. Connect every tool and model into complex automated pipelines.
          </p>
          <button className="flex items-center gap-2 bg-white text-black rounded-full px-4 py-2 text-sm font-medium">
            New Workflow <ArrowRight size={16} />
          </button>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-50 bg-[radial-gradient(circle_at_30%_30%,#444,transparent_60%)]" />
      </section>

      <div className="mt-6 inline-flex gap-1 bg-neutral-900 rounded-lg p-1">
        {tabs.map((t,i)=>(
          <button key={t} className={`px-4 py-1.5 text-sm rounded-md ${i===0?"bg-neutral-700 text-white":"text-white/60 hover:text-white"}`}>{t}</button>
        ))}
      </div>

      <div className="mt-16 flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center mb-4">🧊</div>
        <div className="text-lg font-medium">No Workflows Yet</div>
        <p className="text-sm text-white/50 max-w-sm mt-1">
          You haven&apos;t created any workflows yet. Get started by creating your first one.
        </p>
        <button className="mt-5 bg-white text-black rounded-full px-5 py-2 text-sm font-medium">New Workflow</button>
        <button className="mt-3 text-sm text-white/60 hover:text-white">Learn More ↗</button>
      </div>
    </div>
  );
}
