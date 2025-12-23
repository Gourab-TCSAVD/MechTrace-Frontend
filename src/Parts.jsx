import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, Settings, FileText, Link, Info, X, Loader2, AlertCircle, ExternalLink } from 'lucide-react';

const Parts = () => {
  const [parts, setParts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activePart, setActivePart] = useState(null);
  const [machineNameInput, setMachineNameInput] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const fetchParts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:8000/parts/?status=${filterStatus}`);
      setParts(response.data);
      setError(null);
    } catch (err) {
      setError("Could not sync with inventory database.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchParts();
  }, [filterStatus]);

  const handleLinkSubmit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      await axios.post(`http://localhost:8000/machines/associate?machine_name=${machineNameInput}&part_number=${activePart.number}`);
      setIsModalOpen(false);
      setMachineNameInput("");
      fetchParts(); // Refresh list to show new link status
    } catch (err) {
      alert("Error: Machine name not found in system.");
    } finally {
      setActionLoading(false);
    }
  };

  const filteredParts = parts.filter(p => 
    p.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 max-w-7xl mx-auto bg-gray-50 min-h-screen font-sans">
      {/* --- Header Section --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Parts Inventory</h1>
          <p className="text-gray-500 mt-1">Manage technical drawings and machine associations.</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search PN or Name..."
              className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none w-72 bg-white shadow-sm transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 shadow-sm">
            <Filter className="w-4 h-4 text-gray-400" />
            <select 
              className="outline-none bg-transparent text-sm font-medium text-gray-700 cursor-pointer"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Parts</option>
              <option value="linked">Linked Only</option>
              <option value="unlinked">Unlinked Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* --- Parts Grid --- */}
      {loading ? (
        <div className="flex flex-col items-center justify-center h-96">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
          <p className="text-gray-500 animate-pulse">Loading technical data...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredParts.map((part) => (
            <div key={part.uuid} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 rounded-xl ${part.linked_machine ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                    <Settings className="w-6 h-6" />
                  </div>
                  <span className={`text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full ${part.linked_machine ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {part.linked_machine ? 'Linked' : 'Unlinked'}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-800 leading-tight mb-1">{part.name}</h3>
                <p className="text-sm font-mono text-blue-600 font-semibold mb-4 tracking-tighter">REF: {part.number}</p>
                <p className="text-gray-500 text-sm line-clamp-2 h-10 mb-6 italic">{part.description || "No technical description available."}</p>

                <div className="grid grid-cols-2 gap-3">
                  {/* Button 1: Drawing */}
                  <button 
                    onClick={() => window.open(`http://localhost:8000/parts/${part.uuid}/drawing`, '_blank')}
                    className="flex items-center justify-center gap-2 text-sm font-semibold py-2.5 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <FileText className="w-4 h-4" /> Drawing
                  </button>

                  {/* Button 2: Logic-based Link/Info */}
                  {part.linked_machine ? (
                    <button 
                      onClick={() => { setActivePart(part); setIsModalOpen(true); }}
                      className="flex items-center justify-center gap-2 text-sm font-semibold py-2.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                    >
                      <Info className="w-4 h-4" /> Machine
                    </button>
                  ) : (
                    <button 
                      onClick={() => { setActivePart(part); setIsModalOpen(true); }}
                      className="flex items-center justify-center gap-2 text-sm font-semibold py-2.5 rounded-xl bg-green-50 text-green-700 hover:bg-green-100 transition-colors border border-green-100"
                    >
                      <Link className="w-4 h-4" /> Link
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- Unified Modal --- */}
      {isModalOpen && activePart && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in duration-200">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {activePart.linked_machine ? 'Machine Assignment' : 'Assign to Machine'}
                </h2>
                <button onClick={() => { setIsModalOpen(false); setMachineNameInput(""); }} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X className="w-6 h-6 text-gray-400" />
                </button>
              </div>

              {activePart.linked_machine ? (
                /* VIEW: Machine Info */
                <div className="space-y-6">
                  <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 text-center">
                    <p className="text-sm text-blue-600 font-semibold uppercase tracking-wider mb-2">Currently Used In</p>
                    <h4 className="text-3xl font-black text-blue-900">{activePart.linked_machine}</h4>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm py-2 border-b border-gray-50">
                      <span className="text-gray-500">Part Name</span>
                      <span className="font-medium text-gray-800">{activePart.name}</span>
                    </div>
                    <div className="flex justify-between text-sm py-2">
                      <span className="text-gray-500">Serial/PN</span>
                      <span className="font-mono font-medium text-gray-800">{activePart.number}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-gray-800 transition-all shadow-lg shadow-gray-200"
                  >
                    Got it
                  </button>
                </div>
              ) : (
                /* VIEW: Linking Form */
                <form onSubmit={handleLinkSubmit} className="space-y-6">
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Associate part <span className="font-bold text-gray-800">{activePart.number}</span> with a machine to track its installation site.
                  </p>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Machine Name</label>
                    <input 
                      autoFocus
                      required
                      type="text" 
                      placeholder="e.g. LATHE-04, PRESS-01"
                      className="w-full border-2 border-gray-100 p-4 rounded-2xl focus:border-blue-500 outline-none transition-all text-lg font-medium"
                      value={machineNameInput}
                      onChange={(e) => setMachineNameInput(e.target.value)}
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={actionLoading}
                    className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 disabled:bg-blue-300 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
                  >
                    {actionLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Link className="w-5 h-5" /> Link Part Now</>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Parts;