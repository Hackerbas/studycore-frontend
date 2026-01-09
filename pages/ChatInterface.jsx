import { useState, useRef, useEffect } from 'react';
import { API_URL } from '../config';

const ChatInterface = () => {
  const [messages, setMessages] = useState([
    { role: 'ai', content: "I've analyzed your uploaded materials. What would you like to study?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ message: userMsg }),
      });
      
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'ai', content: data.response || "Error connecting to brain." }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: "Network Error." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#050505] text-white font-sans">
      {/* Navbar */}
      <div className="p-4 border-b border-white/10 bg-black/50 backdrop-blur-md flex justify-between items-center fixed top-0 w-full z-50">
        <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
            <span className="font-bold tracking-wider">StudyCore AI</span>
        </div>
        <button onClick={() => window.history.back()} className="text-sm text-slate-400 hover:text-white">Exit Session</button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto pt-20 pb-32 px-4 scrollbar-hide">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-5 rounded-2xl text-lg leading-relaxed shadow-xl ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-[#1a1a1a] border border-white/10 text-slate-200 rounded-tl-none'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
             <div className="flex justify-start">
               <div className="bg-[#1a1a1a] border border-white/10 p-4 rounded-2xl rounded-tl-none flex gap-2 items-center">
                 <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></div>
                 <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-100"></div>
                 <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-200"></div>
               </div>
             </div>
          )}
          <div ref={bottomRef}></div>
        </div>
      </div>

      {/* Input Area */}
      <div className="fixed bottom-0 w-full bg-black/80 backdrop-blur-xl border-t border-white/10 p-6">
        <form onSubmit={handleSend} className="max-w-3xl mx-auto relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about the book..."
            className="w-full bg-[#1a1a1a] border border-white/10 text-white p-4 pr-16 rounded-xl focus:outline-none focus:border-blue-500 transition-colors shadow-2xl"
          />
          <button 
            type="submit" 
            disabled={loading}
            className="absolute right-2 top-2 p-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors disabled:opacity-50"
          >
            ➜
          </button>
        </form>
      </div>
    </div>
  );
};
export default ChatInterface;
