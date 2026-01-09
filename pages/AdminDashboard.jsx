import { useState, useEffect } from 'react';
import FileUpload from '../components/FileUpload';

const AdminDashboard = () => {
  const [docs, setDocs] = useState([]);
  const [name, setName] = useState('Admin');

  useEffect(() => {
    // Get admin name if available
    const savedName = localStorage.getItem('name');
    if (savedName) setName(savedName.split(' ')[0]);
    fetchDocs();
  }, []);

  const fetchDocs = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://127.0.0.1:5000/api/documents', {
          headers: { 'Authorization': 'Bearer ' + token }
      });
      if (res.ok) setDocs(await res.json());
    } catch (err) {
      console.error("Failed to fetch docs", err);
    }
  };

  return (
    <div className="min-h-screen bg-richBlack text-white p-6 md:p-10 font-sans selection:bg-richPurple selection:text-white relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-richPurple/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-richCyan/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <header className="flex justify-between items-end mb-12 border-b border-white/5 pb-8">
          <div>
            <div className="text-xs font-bold text-richPurple tracking-widest uppercase mb-2">● System Override • Administrator Access</div>
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
              Admin Nexus
            </h1>
          </div>
          <button 
            onClick={() => { localStorage.clear(); window.location.href = '/'; }} 
            className="group flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-red-400 transition-colors px-4 py-2 rounded-full border border-white/5 hover:border-red-500/20 bg-black/20"
          >
            <span>Secure Logout</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Left Column: Upload Station */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-gradient-to-b from-white/5 to-transparent border border-white/10 p-1 rounded-3xl backdrop-blur-md">
                <div className="bg-black/40 rounded-[22px] p-6">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-3 text-white">
                        <span className="w-8 h-8 rounded-lg bg-richCyan/20 text-richCyan flex items-center justify-center text-sm">↓</span> 
                        Ingest Data
                    </h2>
                    <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                        Upload curriculum PDFs here. The Neural Engine will vectorize and index them immediately for the student body.
                    </p>
                    <FileUpload onUploadSuccess={fetchDocs} />
                </div>
            </div>
            
            {/* System Stats (Decorative) */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">System Health</h3>
                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between text-xs text-slate-400 mb-1"><span>Vector DB Capacity</span> <span>12%</span></div>
                        <div className="h-1 bg-white/10 rounded-full overflow-hidden"><div className="h-full w-[12%] bg-richPurple"></div></div>
                    </div>
                    <div>
                        <div className="flex justify-between text-xs text-slate-400 mb-1"><span>API Latency</span> <span>42ms</span></div>
                        <div className="h-1 bg-white/10 rounded-full overflow-hidden"><div className="h-full w-[80%] bg-green-400"></div></div>
                    </div>
                </div>
            </div>
          </div>

          {/* Right Column: Knowledge Base */}
          <div className="lg:col-span-2">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md min-h-[500px]">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-xl font-bold flex items-center gap-3 text-white">
                        <span className="w-8 h-8 rounded-lg bg-richPurple/20 text-richPurple flex items-center justify-center text-sm">📚</span> 
                        Knowledge Base
                    </h2>
                    <div className="text-xs font-bold text-slate-500 bg-black/30 px-3 py-1 rounded-full border border-white/5">
                        {docs.length} FILES INDEXED
                    </div>
                </div>

                {docs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-white/5 rounded-2xl bg-black/20">
                        <div className="text-4xl mb-4 opacity-20">📂</div>
                        <div className="text-slate-500 font-medium">No textbooks active.</div>
                        <div className="text-xs text-slate-600 mt-1">Upload a PDF to initialize the core.</div>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {docs.map((doc) => (
                            <div key={doc.id} className="group relative flex items-center justify-between p-4 bg-black/40 rounded-xl border border-white/5 hover:border-richPurple/50 transition-all hover:bg-white/5">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-richPurple/20 to-richIndigo/20 text-richPurple border border-richPurple/20 flex items-center justify-center font-bold text-xs shadow-lg shadow-richPurple/5">
                                        PDF
                                    </div>
                                    <div>
                                        <div className="font-medium text-white group-hover:text-richCyan transition-colors">{doc.name}</div>
                                        <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                                            <span>{doc.date}</span>
                                            <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
                                            <span>{doc.size}</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-3">
                                    <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-green-400 bg-green-400/10 px-3 py-1.5 rounded-full border border-green-400/20 shadow-[0_0_10px_rgba(74,222,128,0.1)]">
                                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                                        Active
                                    </div>
                                    <button className="p-2 text-slate-500 hover:text-white transition-colors hover:bg-white/10 rounded-lg">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;