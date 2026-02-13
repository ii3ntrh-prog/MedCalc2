import NexusCalculator from "@/components/NexusCalculator";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 h-64 absolute top-0 left-0 w-full -z-10">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80')] opacity-10 mix-blend-overlay bg-cover bg-center"></div>
      </div>
      
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8 text-white">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-primary/20 text-primary-foreground px-2 py-0.5 rounded text-xs font-medium border border-primary/30">
              EMERGENCY MEDICINE
            </span>
            <span className="text-slate-400 text-xs font-medium">
              v2.4.0
            </span>
          </div>
          <h2 className="text-lg font-light text-slate-300">Clinical Decision Support Tool</h2>
        </div>

        <NexusCalculator />
      </main>
      
      <footer className="py-8 text-center text-slate-400 text-sm">
        <p>© 2026 Emergency Medicine Tools. For educational purposes only.</p>
      </footer>
    </div>
  );
}
