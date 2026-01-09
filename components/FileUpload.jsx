import { useState } from 'react';
import { API_URL } from '../config';

const FileUpload = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      console.log("Uploading to:", API_URL + '/api/upload'); // Debug Log
      const token = localStorage.getItem('token');
      
      const res = await fetch(`${API_URL}/api/upload`, {
        method: 'POST',
        headers: { 
            'Authorization': `Bearer ${token}` 
        },
        body: formData,
      });

      const data = await res.json();
      
      if (res.ok) {
        setMessage('✅ File uploaded successfully!');
        if (onUploadSuccess) onUploadSuccess();
      } else {
        setMessage('❌ Upload failed: ' + (data.error || data.msg));
      }
    } catch (err) {
      console.error(err);
      setMessage('❌ Network error. Check console.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Ingest Data</h3>
      <form onSubmit={handleUpload} className="space-y-4">
        <input 
          type="file" 
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-richPurple/20 file:text-richPurple hover:file:bg-richPurple/30 transition-all cursor-pointer"
        />
        <button disabled={uploading} className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">
          {uploading ? 'Processing...' : 'Upload PDF'}
        </button>
        {message && <div className="text-xs text-center mt-2 font-mono text-slate-300">{message}</div>}
      </form>
    </div>
  );
};
export default FileUpload;
