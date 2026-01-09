import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-richBlack text-white font-sans overflow-x-hidden selection:bg-richPurple selection:text-white">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-richBlack/50 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-richPurple to-richIndigo rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-richPurple/50">AI</div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">StudyCore</span>
          </div>
          <div className="flex gap-4">
            <Link to="/login" className="px-6 py-2 text-sm font-medium text-slate-300 hover:text-white transition">Sign In</Link>
            <Link to="/register" className="px-6 py-2 text-sm font-medium bg-white text-black rounded-full hover:bg-richCyan hover:text-black transition shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-richPurple/20 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-richIndigo/10 rounded-full blur-[100px]"></div>

        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 mb-8 border border-richPurple/30 rounded-full bg-richPurple/10 text-richCyan text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(124,58,237,0.3)]">
            ✨ Reinventing Education
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-tight">
            Master Every <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-richPurple via-richIndigo to-richCyan animate-pulse">
              Concept.
            </span>
          </h1>
          
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            The first AI Tutor that doesn't just guess. Upload your exact textbooks and get answers grounded in <span className="text-white font-semibold">your reality</span>, not the internet's noise.
          </p>

          <div className="flex justify-center gap-6">
            <Link to="/register" className="px-10 py-5 bg-gradient-to-r from-richPurple to-richIndigo text-white font-bold rounded-2xl hover:scale-105 transition shadow-2xl shadow-richPurple/40 ring-1 ring-white/20">
              Start Learning Free
            </Link>
            <button className="px-10 py-5 bg-white/5 border border-white/10 text-white font-medium rounded-2xl hover:bg-white/10 transition backdrop-blur-md">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Stats / Trust */}
      <div className="border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
                ['10k+', 'Pages Indexed'],
                ['0%', 'Hallucination'],
                ['24/7', 'AI Availability'],
                ['A+', 'Student Results']
            ].map(([val, label], i) => (
                <div key={i}>
                    <div className="text-3xl font-bold text-white mb-1">{val}</div>
                    <div className="text-sm text-richPurple font-medium uppercase tracking-wider">{label}</div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
export default LandingPage;
