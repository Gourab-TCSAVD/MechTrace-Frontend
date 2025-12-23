import { useState } from 'react';
import axios from 'axios';
import { Search, Box, MapPin, FileText } from 'lucide-react';

const MachinePartsList = () => {
  const [search, setSearch] = useState({ name: '', site: '' });
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchParts = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Assuming your FastAPI endpoint is /machines/details?name=...&site=...
      const res = await axios.get(`http://localhost:8000/machines/details`, {
        params: { name: search.name, site: search.site }
      });
      setData(res.data);
    } catch (err) {
      alert("Machine not found at this site");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-md p-6 border border-slate-100 mb-8">
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Box className="text-blue-600" /> Machine Inventory Lookup
        </h2>
        <form onSubmit={fetchParts} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Machine Name"
            value={search.name}
            onChange={(e) => setSearch({ ...search, name: e.target.value })}
            required
          />
          <input
            className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Site Name"
            value={search.site}
            onChange={(e) => setSearch({ ...search, site: e.target.value })}
            required
          />
          <button className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition flex items-center justify-center gap-2">
            <Search size={18} /> {loading ? 'Searching...' : 'Find Parts'}
          </button>
        </form>
      </div>

      {data && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{data.name}</h1>
              <div className="flex items-center text-slate-500 text-sm gap-1">
                <MapPin size={14} /> {data.site}
              </div>
            </div>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
              {data.parts.length} Parts Found
            </span>
          </div>

          <div className="grid gap-4">
            {data.parts.length > 0 ? (
              data.parts.map((part) => (
                <div key={part.uuid} className="bg-white border border-slate-200 p-4 rounded-lg flex items-center justify-between hover:shadow-md transition">
                  <div className="flex items-center gap-4">
                    <div className="bg-slate-100 p-2 rounded-md">
                      <Box className="text-slate-600" size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{part.name}</p>
                      <p className="text-xs text-slate-500">Part No: {part.number}</p>
                    </div>
                  </div>
                  <a 
                    href={`http://localhost:8000/parts/${part.uuid}/drawing`}
                    target="_blank"
                    className="flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    <FileText size={16} /> View Drawing
                  </a>
                </div>
              ))
            ) : (
              <div className="text-center py-10 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
                <p className="text-slate-400">No parts currently associated with this machine.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MachinePartsList;