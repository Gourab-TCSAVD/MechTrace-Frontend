import { useState } from 'react';
import axios from 'axios';
import { Package, Upload } from 'lucide-react';

const AddPart = () => {
  const [file, setFile] = useState(null);
  const [details, setDetails] = useState({ name: '', number: '', description: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append('name', details.name);
    formData.append('number', details.number);
    formData.append('description', details.description);
    formData.append('file', file);

    try {
      await axios.post('http://localhost:8000/parts/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Part Created Successfully!');
      setDetails({ name: '', number: '', description: '' });
      setFile(null);
    } catch (err) {
      console.error(err);
      alert('Failed to create part');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md border border-slate-100">
      <div className="flex items-center gap-2 mb-4 text-emerald-600">
        <Package size={24} />
        <h3 className="text-lg font-bold text-slate-800">Add New Part</h3>
      </div>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          className="w-full p-2 border rounded-md"
          placeholder="Part Name"
          value={details.name}
          onChange={(e) => setDetails({...details, name: e.target.value})}
          required
        />
        <input
          className="w-full p-2 border rounded-md"
          placeholder="Part Number"
          value={details.number}
          onChange={(e) => setDetails({...details, number: e.target.value})}
          required
        />
        <textarea
          className="w-full p-2 border rounded-md"
          placeholder="Description"
          value={details.description}
          onChange={(e) => setDetails({...details, description: e.target.value})}
        />
        <div className="border-2 border-dashed border-slate-200 p-2 rounded-md">
          <label className="flex items-center justify-center gap-2 cursor-pointer text-slate-500 hover:text-blue-500">
            <Upload size={18} />
            <span className="text-sm">{file ? file.name : 'Upload PDF Drawing'}</span>
            <input type="file" className="hidden" accept=".pdf" onChange={(e) => setFile(e.target.files[0])} required />
          </label>
        </div>
        <button 
          disabled={loading}
          type="submit" 
          className="w-full bg-emerald-600 text-white py-2 rounded-md hover:bg-emerald-700 transition disabled:bg-slate-300"
        >
          {loading ? 'Uploading...' : 'Create Part'}
        </button>
      </form>
    </div>
  );
};

export default AddPart;