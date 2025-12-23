import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, MapPin, Package, Eye, X, Loader2, Factory, Cpu, FileText } from 'lucide-react';

const Machines = () => {
  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Modal states
  const [selectedMachine, setSelectedMachine] = useState(null);
  const [machineDetails, setMachineDetails] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const fetchMachines = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8000/machines/');
      setMachines(res.data);
    } catch (err) {
      console.error("Error fetching machines", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMachineDetails = async (machine) => {
    setSelectedMachine(machine);
    setModalLoading(true);
    try {
      // Reusing your existing services.get_machine_with_parts logic
      const res = await axios.get(`http://localhost:8000/machines/details?name=${machine.name}&site=${machine.site}`);
      setMachineDetails(res.data);
    } catch (err) {
      console.error("Error fetching parts for machine", err);
    } finally {
      setModalLoading(false);
    }
  };

  useEffect(() => { fetchMachines(); }, []);

  const filteredMachines = machines.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.site.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 max-w-7xl mx-auto bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Machine Assets</h1>
          <p className="text-gray-500">Monitor site locations and associated hardware</p>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by name or site..."
            className="pl-11 pr-4 py-3 border border-gray-200 rounded-2xl w-80 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center h-64"><Loader2 className="animate-spin text-blue-600 w-10 h-10" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMachines.map(machine => (
            <div key={machine.uuid} className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-gray-100 p-3 rounded-2xl text-gray-700">
                  <Factory className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  <Package className="w-3 h-3" /> {machine.part_count} Parts
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-800">{machine.name}</h3>
              <div className="flex items-center gap-2 text-gray-500 text-sm mt-2 mb-4">
                <MapPin className="w-4 h-4" /> {machine.site}
              </div>

              <button 
                onClick={() => fetchMachineDetails(machine)}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-blue-600 transition-colors"
              >
                <Eye className="w-4 h-4" /> View Linked Parts
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Modal: Linked Parts List */}
      {selectedMachine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col shadow-2xl animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="p-6 border-b flex justify-between items-center bg-gray-50">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedMachine.name}</h2>
                <p className="text-sm text-gray-500">{selectedMachine.site} — Inventory List</p>
              </div>
              <button onClick={() => {setSelectedMachine(null); setMachineDetails(null);}} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto bg-white">
              {modalLoading ? (
                <div className="flex justify-center py-20"><Loader2 className="animate-spin text-blue-600" /></div>
              ) : machineDetails?.parts?.length > 0 ? (
                <div className="space-y-4">
                  {machineDetails.parts.map(part => (
                    <div key={part.uuid} className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl hover:bg-blue-50 transition-colors group">
                      <div className="flex items-center gap-4">
                        <div className="bg-white p-2 rounded-lg border border-gray-200 group-hover:border-blue-200"><Cpu className="w-5 h-5 text-blue-500" /></div>
                        <div>
                          <p className="font-bold text-gray-800">{part.name}</p>
                          <p className="text-xs font-mono text-gray-400">PN: {part.number}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => window.open(`http://localhost:8000/parts/${part.uuid}/drawing`, '_blank')}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        title="View Drawing"
                      >
                        <FileText className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <Package className="w-12 h-12 text-gray-200 mx-auto mb-2" />
                  <p className="text-gray-500">No parts currently linked to this machine.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Machines;