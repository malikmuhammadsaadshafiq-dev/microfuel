import Link from 'next/link';
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">MicroFuel</span>
        <Link href="/dashboard" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Get Started</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop muscle wasting and hair loss from inadequate protein on 800-</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Adults aged 30-55 currently prescribed Ozempic, Wegovy, Mounjaro, or Zepbound who need to maintain muscle mass and prevent deficiencies while eating 800-1200 calories/day who preserve lean muscle mass during rapid weight loss</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Adults aged 30-55 currently prescribed Ozempic, Wegovy, Mounjaro, or Zepbound who need to maintain muscle mass and prevent deficiencies while eating 800-1200 calories/day</p>
        <Link href="/dashboard" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Start Free Today</Link>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Muscle wasting and hair loss from inadequate protein on 800-calorie days</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Protein-density optimizer algorithm that ranks recipes by grams of protein per 100 calories and auto-suggests high-density additions to hit 60-80g daily protein targets</h3><p className="text-slate-400 text-sm">Streamline your workflow with protein-density optimizer algorithm that ranks recipes by grams of protein per 100 calories and auto-suggests high-density additions to hit 60-80g daily protein targets.</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Micro-nutrient adequacy analyzer that cross-references weekly meal plans against RDIs to flag deficiencies (B12, iron, magnesium) common in low-volume diets</h3><p className="text-slate-400 text-sm">Streamline your workflow with micro-nutrient adequacy analyzer that cross-references weekly meal plans against rdis to flag deficiencies (b12, iron, magnesium) common in low-volume diets.</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Smart portion scaler that automatically converts standard recipes to 1/3 or 1/2 portions with adjusted cooking times and ingredient shopping lists</h3><p className="text-slate-400 text-sm">Streamline your workflow with smart portion scaler that automatically converts standard recipes to 1/3 or 1/2 portions with adjusted cooking times and ingredient shopping lists.</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">MicroFuel</h2><p className="text-slate-300 mb-6">Nutrient-density meal planner for GLP-1 drug users that optimizes protein-per-bite and prevents malnutrition when eating</p><Link href="/dashboard" className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">Open Dashboard</Link></div></section>
    </main>
  );
}
