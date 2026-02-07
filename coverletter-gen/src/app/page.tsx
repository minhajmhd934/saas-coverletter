import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white selection:bg-purple-500/30">
      <nav className="absolute top-0 w-full p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="font-bold text-2xl tracking-tighter">CoverGen</div>
        <Link href="/sign-in">
          <button className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Sign In
          </button>
        </Link>
      </nav>

      <main className="flex flex-col items-center gap-8 p-6 text-center max-w-4xl mt-20">
        <div className="inline-flex items-center rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-sm font-medium text-purple-300 backdrop-blur-xl">
          <span>🚀 New: AI Model V5 Released</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
          Generate <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Viral</span> Cover Letters in Seconds
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed">
          Stop wasting hours on applications. Our advanced AI analyzes your resume and job description to craft the perfect, personalized letter that gets you hired.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link href="/dashboard">
            <button className="px-8 py-4 text-lg font-bold rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all shadow-lg hover:shadow-purple-500/25 ring-offset-2 ring-offset-slate-950 focus:ring-2 focus:ring-purple-500">
              Get Started for Free
            </button>
          </Link>
          <button className="px-8 py-4 text-lg font-bold rounded-full border border-slate-700 hover:bg-slate-800 transition-all text-slate-300">
            View Live Demo
          </button>
        </div>

        <div className="mt-20 w-full max-w-5xl rounded-xl border border-slate-800 bg-slate-900/50 shadow-2xl overflow-hidden backdrop-blur-sm">
          <div className="p-4 border-b border-slate-800 flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/50" />
          </div>
          <div className="p-10 text-left font-mono text-sm text-slate-400">
            <p className="text-purple-400">$ analyzing_resume.pdf...</p>
            <p className="text-green-400">$ match_found: "Senior Developer"</p>
            <p className="text-blue-400">$ generating_letter...</p>
            <br />
            <p className="text-slate-300">"Dear Hiring Manager,</p>
            <p className="text-slate-300 mt-2">I was thrilled to discover the opening for the Senior Developer role..."</p>
          </div>
        </div>
      </main>
    </div>
  );
}
