import { useState } from 'react';
import { Link } from 'react-router-dom';

const QuizInterface = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);

  const startQuiz = async () => {
    setLoading(true);
    try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://127.0.0.1:5000/api/quiz', {
            method: 'POST',
            headers: { 'Authorization': 'Bearer ' + token }
        });
        const data = await res.json();
        setQuestions(data);
        setStarted(true);
    } catch (err) {
        alert("Failed to generate quiz. Make sure you have uploaded documents!");
    } finally {
        setLoading(false);
    }
  };

  const handleAnswer = (index) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(index);
    if (index === questions[currentQ].correct) setScore(score + 1);

    setTimeout(() => {
        if (currentQ < questions.length - 1) {
            setCurrentQ(currentQ + 1);
            setSelectedOpt(null);
        } else {
            setFinished(true);
        }
    }, 1200);
  };

  if (!started) {
      return (
        <div className="min-h-screen bg-[#0B0F19] text-white flex items-center justify-center font-sans p-6">
            <div className="max-w-md w-full text-center space-y-8">
                <div className="w-24 h-24 bg-gradient-to-br from-richPurple to-richIndigo rounded-3xl mx-auto flex items-center justify-center shadow-2xl shadow-richPurple/30">
                    <span className="text-5xl">⚡</span>
                </div>
                <div>
                    <h1 className="text-4xl font-bold mb-2">Quiz Engine</h1>
                    <p className="text-slate-400">The AI will scan your uploaded books and generate a custom exam.</p>
                </div>
                <button onClick={startQuiz} disabled={loading} className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-richCyan transition-all shadow-xl disabled:opacity-50">
                    {loading ? "Constructing Exam..." : "Start Simulation"}
                </button>
                <Link to="/student" className="block text-slate-500 hover:text-white text-sm">Cancel</Link>
            </div>
        </div>
      );
  }

  if (finished) {
      return (
        <div className="min-h-screen bg-[#0B0F19] text-white flex items-center justify-center font-sans">
            <div className="text-center space-y-6">
                <h1 className="text-5xl font-bold">Session Complete</h1>
                <div className="text-2xl text-slate-300">You scored <span className="text-richCyan font-bold">{score}</span> / {questions.length}</div>
                <div className="flex gap-4 justify-center">
                    <button onClick={() => window.location.reload()} className="px-6 py-3 bg-white/10 rounded-lg hover:bg-white/20 transition">Retry</button>
                    <Link to="/student" className="px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-richCyan transition">Dashboard</Link>
                </div>
            </div>
        </div>
      );
  }

  const q = questions[currentQ];
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white flex flex-col font-sans">
        <div className="h-1 bg-white/10 w-full"><div className="h-full bg-richPurple transition-all duration-500" style={{width: `${((currentQ + 1) / questions.length) * 100}%`}}></div></div>
        <div className="flex-1 flex items-center justify-center p-6">
            <div className="max-w-2xl w-full">
                <div className="flex justify-between items-center mb-8 text-slate-500 text-sm font-bold uppercase tracking-widest">
                    <span>Question {currentQ + 1} of {questions.length}</span>
                    <span>Score: {score}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold mb-8 leading-tight">{q.question}</h2>
                <div className="space-y-4">
                    {q.options.map((opt, i) => (
                        <button key={i} onClick={() => handleAnswer(i)} className={`w-full p-6 rounded-xl text-left border transition-all duration-200 flex justify-between items-center ${selectedOpt === null ? 'bg-white/5 border-white/10 hover:bg-white/10' : i === q.correct ? 'bg-green-500/20 border-green-500 text-green-400' : selectedOpt === i ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-white/5 border-white/5 opacity-50'}`}>
                            <span className="font-medium">{opt}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
};
export default QuizInterface;
