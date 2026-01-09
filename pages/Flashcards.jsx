import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Flashcards = () => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => { generateDeck(); }, []);

  const generateDeck = async () => {
    setLoading(true);
    try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://127.0.0.1:5000/api/flashcards', { method: 'POST', headers: { 'Authorization': 'Bearer ' + token } });
        const data = await res.json();
        setCards(data);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  };

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => { setCurrentIndex((prev) => (prev + 1) % cards.length); }, 200);
  };

  if (loading) return <div className="min-h-screen bg-[#0B0F19] text-white flex items-center justify-center">Loading Deck...</div>;

  const currentCard = cards[currentIndex];
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white font-sans flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-8 left-0 w-full px-8 flex justify-between items-center z-20">
            <Link to="/student" className="text-slate-400 hover:text-white transition">← Dashboard</Link>
            <div className="text-sm font-bold uppercase tracking-widest text-slate-500">Card {currentIndex + 1} / {cards.length}</div>
        </div>
        <div className="relative w-full max-w-xl aspect-[3/2] perspective-[1000px] group cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
            <div className={`relative w-full h-full duration-500 transform-style-3d transition-transform ${isFlipped ? 'rotate-y-180' : ''}`} style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
                <div className="absolute inset-0 backface-hidden bg-black/40 border border-white/10 rounded-3xl backdrop-blur-xl flex flex-col items-center justify-center p-10 shadow-2xl">
                    <h2 className="text-3xl font-bold">{currentCard.front}</h2>
                    <div className="absolute bottom-6 text-xs text-slate-500">Tap to reveal</div>
                </div>
                <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-richPurple/20 to-richIndigo/20 border border-richPurple/50 rounded-3xl backdrop-blur-xl flex flex-col items-center justify-center p-10 shadow-2xl" style={{ transform: 'rotateY(180deg)' }}>
                    <div className="text-center text-xl font-medium">{currentCard.back}</div>
                </div>
            </div>
        </div>
        <div className="mt-12 flex gap-4 z-20">
            <button onClick={generateDeck} className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 hover:text-white">Regenerate</button>
            <button onClick={nextCard} className="px-8 py-3 bg-white text-black font-bold rounded-xl hover:bg-richCyan">Next Card →</button>
        </div>
    </div>
  );
};
export default Flashcards;
