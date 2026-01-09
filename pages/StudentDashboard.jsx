import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const messagesEndRef = useRef(null); // To auto-scroll to bottom
  const navigate = useNavigate();

  // Get user info
  const userName = localStorage.getItem('name') || 'Student';
  const userRole = localStorage.getItem('role') || 'student';
  const token = localStorage.getItem('token');

  // Initial Welcome Message
  useEffect(() => {
    if (userRole === 'admin') {
      setChatHistory([{ role: 'system', content: '👨‍🏫 Admin Console Ready. Upload global study materials here.' }]);
    } else {
      setChatHistory([{ role: 'system', content: '🎓 Student Console Ready. The AI is synced with the class material.' }]);
    }
  }, [userRole]);

  // Auto-scroll to bottom when new message arrives
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  // --- HANDLERS (Same logic, just better UI) ---
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('https://studycore-server.onrender.com/api/upload', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (response.ok) {
        setChatHistory(prev => [...prev, { role: 'system', content: `✅ System Update: ${file.name} is now live.` }]);
      } else {
        alert("Upload failed");
      }
    } catch (error) {
      alert('Upload failed');
    }
    setIsUploading(false);
  };

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    const newHistory = [...chatHistory, { role: 'user', content: message }];
    setChatHistory(newHistory);
    setMessage('');

    try {
      const response = await fetch('https://studycore-server.onrender.com/api/chat', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ message: message })
      });
      const data = await response.json();
      setChatHistory(prev => [...prev, { role: 'ai', content: data.response }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'system', content: "⚠️ Network Error. Please retry." }]);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    // MAIN CONTAINER: Locked to 100% Screen Height (No Window Scroll)
    <div className="h-screen bg-slate-900 text-gray-100 flex flex-col overflow-hidden font-sans">
      
      {/* --- NAVBAR --- */}
      <nav className="h-16 bg-slate-800 border-b border-slate-700 px-6 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20">S</div>
          <span className="text-xl font-bold tracking-tight">StudyCore</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-medium text-gray-200">{userName}</div>
            <div className="text-xs text-indigo-400 font-bold uppercase">{userRole}</div>
          </div>
          <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </nav>

      {/* --- BODY CONTENT (Split Layout) --- */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* LEFT SIDEBAR (Controls) - Hidden on mobile, visible on desktop */}
        <aside className="w-80 bg-slate-800 border-r border-slate-700 p-6 flex-col gap-6 hidden md:flex overflow-y-auto">
          
          {/* UPLOAD CARD (Admins Only) */}
          {userRole === 'admin' ? (
            <div className="bg-slate-700/50 p-5 rounded-xl border border-dashed border-slate-600">
              <h3 className="text-indigo-400 font-bold text-sm mb-2 uppercase tracking-wider">Instructor Controls</h3>
              <p className="text-xs text-gray-400 mb-4">Upload PDF materials for the class.</p>
              
              <label className="flex items-center justify-center w-full h-24 bg-slate-800 hover:bg-slate-750 border border-slate-600 rounded-lg cursor-pointer transition-all group">
                <div className="text-center">
                  <span className="text-2xl block mb-1 group-hover:scale-110 transition-transform">📄</span>
                  <span className="text-xs text-gray-400">{isUploading ? 'Uploading...' : 'Click to Upload PDF'}</span>
                </div>
                <input type="file" className="hidden" onChange={handleFileUpload} accept=".pdf" />
              </label>
            </div>
          ) : (
            <div className="bg-slate-700/30 p-5 rounded-xl border border-l-4 border-l-green-500 border-slate-700">
              <h3 className="text-green-400 font-bold text-sm mb-1 uppercase tracking-wider">Status: Active</h3>
              <p className="text-xs text-gray-400">You are connected to the live classroom material.</p>
            </div>
          )}

          {/* RULES CARD */}
          <div className="mt-auto bg-slate-900 rounded-xl p-4 border border-slate-700">
            <h4 className="text-gray-200 font-bold text-sm mb-2">System Guardrails</h4>
            <ul className="text-xs text-gray-400 space-y-2">
              <li className="flex gap-2">
                <span className="text-indigo-500">●</span> Answers strictly from text
              </li>
              <li className="flex gap-2">
                <span className="text-indigo-500">●</span> Off-topic queries blocked
              </li>
              <li className="flex gap-2">
                <span className="text-indigo-500">●</span> Real-time processing
              </li>
            </ul>
          </div>
        </aside>

        {/* RIGHT SIDE (Chat Interface) */}
        <main className="flex-1 flex flex-col relative bg-slate-900">
          
          {/* MESSAGES AREA (Scrollable) */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 scroll-smooth">
            {chatHistory.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-br-none' 
                    : msg.role === 'system'
                    ? 'bg-slate-800/50 text-gray-500 text-center w-full shadow-none text-xs py-2'
                    : 'bg-slate-800 text-gray-200 border border-slate-700 rounded-bl-none'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* INPUT AREA (Pinned to Bottom) */}
          <div className="p-4 bg-slate-800 border-t border-slate-700">
            <div className="max-w-4xl mx-auto flex gap-3">
              <input 
                type="text" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={userRole === 'admin' ? "Test the system..." : "Ask a question about the material..."}
                className="flex-1 bg-slate-900 border border-slate-600 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-500"
              />
              <button 
                onClick={handleSendMessage}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-lg shadow-indigo-500/20"
              >
                Send
              </button>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
};

export default Dashboard;