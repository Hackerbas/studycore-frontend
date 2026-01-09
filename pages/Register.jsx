import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_URL } from '../config';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      console.log("Connecting to:", API_URL + '/api/register');
      const res = await fetch(`${API_URL}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        navigate('/login');
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Connection failed. Check console.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] flex flex-col justify-center items-center text-white relative font-sans">
      <Link to="/" className="absolute top-8 left-8 text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-bold uppercase tracking-widest"><span>←</span> Home</Link>
      <div className="w-full max-w-md p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-xl relative z-10">
        <h2 className="text-3xl font-bold text-center mb-10">Initialize Account</h2>
        {error && <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm text-center">{error}</div>}
        <form onSubmit={handleRegister} className="space-y-5">
          <input type="text" placeholder="Full Name" className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white" value={name} onChange={(e) => setName(e.target.value)} required />
          <input type="email" placeholder="Email" className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-richCyan transition-all mt-4">Create Account</button>
        </form>
        <div className="mt-8 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="text-white hover:underline">Login here</Link></div>
      </div>
    </div>
  );
};
export default Register;
