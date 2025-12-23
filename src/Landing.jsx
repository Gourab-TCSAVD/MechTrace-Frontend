import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import PartSearch from "./PartSearch";
import RegisterMachine from "./RegisterMachine";
import AddPart from "./AddPart";
import MachinePartsList from "./MachinePartsList";
import { Cpu, PlusCircle, Search, Factory, ClipboardList, RefreshCw } from "lucide-react";

const LandingPage = () => {
  const [activeComponent, setActiveComponent] = useState("partSearch");
  const [stats, setStats] = useState({ total_machines: 0, total_parts: 0, unlinked_parts: 0 });
  const [loadingStats, setLoadingStats] = useState(true);

    // Function to fetch actual data from DB
  const fetchStats = async () => {
    setLoadingStats(true);
    try {
      const response = await axios.get("http://localhost:8000/inventory/stats");
      setStats(response.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleButtonClick = (component) => {
    setActiveComponent(component);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <header className="mb-10 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Operations Dashboard</h1>
            <p className="text-slate-600 mt-2">Manage your industrial machines and specialized parts inventory.</p>
          </div>
          <button 
            onClick={fetchStats} 
            className="p-2 text-slate-400 hover:text-blue-600 transition-colors"
            title="Refresh Stats"
          >
            <RefreshCw size={20} className={loadingStats ? "animate-spin" : ""} />
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            
            {/* Display Area for Active Component */}
            <div className="transition-all duration-300">
              {activeComponent === "partSearch" && <PartSearch />}
              {activeComponent === "registerMachine" && <RegisterMachine onSuccess={fetchStats} />}
              {activeComponent === "addNewPart" && <AddPart onSuccess={fetchStats} />}
              {activeComponent === "machinePartsList" && <MachinePartsList />}
            </div>

            {/* Action Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Register Machine - Blue */}
              <div
                className={`p-6 rounded-xl shadow-md transition-all cursor-pointer border-2 ${
                  activeComponent === "registerMachine" 
                  ? "bg-blue-600 text-white border-blue-400 scale-[1.02]" 
                  : "bg-white text-slate-800 border-transparent hover:border-blue-500 hover:shadow-lg"
                }`}
                onClick={() => handleButtonClick("registerMachine")}
              >
                <Cpu className={`mb-4 ${activeComponent === 'registerMachine' ? 'text-blue-100' : 'text-blue-600'}`} size={32} />
                <h3 className="text-lg font-bold">Register Machine</h3>
                <p className={`text-sm mt-1 ${activeComponent === 'registerMachine' ? 'text-blue-100' : 'text-slate-500'}`}>
                  Add a new unit to a specific site location.
                </p>
              </div>

              {/* Add New Part - Emerald */}
              <div
                className={`p-6 rounded-xl shadow-md transition-all cursor-pointer border-2 ${
                  activeComponent === "addNewPart" 
                  ? "bg-emerald-600 text-white border-emerald-400 scale-[1.02]" 
                  : "bg-white text-slate-800 border-transparent hover:border-emerald-500 hover:shadow-lg"
                }`}
                onClick={() => handleButtonClick("addNewPart")}
              >
                <PlusCircle className={`mb-4 ${activeComponent === 'addNewPart' ? 'text-emerald-100' : 'text-emerald-600'}`} size={32} />
                <h3 className="text-lg font-bold">Add New Part</h3>
                <p className={`text-sm mt-1 ${activeComponent === 'addNewPart' ? 'text-emerald-100' : 'text-slate-500'}`}>
                  Upload part specs and technical PDF drawings.
                </p>
              </div>

              {/* Search By Part - Indigo */}
              <div
                className={`p-6 rounded-xl shadow-md transition-all cursor-pointer border-2 ${
                  activeComponent === "partSearch" 
                  ? "bg-black text-white border-slate-400 scale-[1.02]" 
                  : "bg-white text-slate-800 border-transparent hover:border-black hover:shadow-lg"
                }`}
                onClick={() => handleButtonClick("partSearch")}
              >
                <Search className={`mb-4 ${activeComponent === 'partSearch' ? 'text-slate-100' : 'text-black'}`} size={32} />
                <h3 className="text-lg font-bold">Search By Part</h3>
                <p className={`text-sm mt-1 ${activeComponent === 'partSearch' ? 'text-slate-100' : 'text-slate-500'}`}>
                   Find specific components by their part number.
                </p>
              </div>

              {/* Search By Machine/Site - Violet */}
              <div
                className={`p-6 rounded-xl shadow-md transition-all cursor-pointer border-2 ${
                  activeComponent === "machinePartsList" 
                  ? "bg-orange-600 text-white border-orange-400 scale-[1.02]" 
                  : "bg-white text-slate-800 border-transparent hover:border-orange-500 hover:shadow-lg"
                }`}
                onClick={() => handleButtonClick("machinePartsList")}
              >
                <ClipboardList className={`mb-4 ${activeComponent === 'machinePartsList' ? 'text-orange-100' : 'text-orange-600'}`} size={32} />
                <h3 className="text-lg font-bold">Site Inventory</h3>
                <p className={`text-sm mt-1 ${activeComponent === 'machinePartsList' ? 'text-orange-100' : 'text-slate-700'}`}>
                   View all parts associated with a specific machine and site.
                </p>
              </div>

            </div>
          </div>

          {/* Right Column: Stats */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 sticky top-10">
              <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Factory size={18} className="text-slate-400" />
                Live Inventory Stats
              </h3>
              <div className="space-y-6">
                <StatItem label="Total Machines" value={stats.total_machines} color="text-blue-600" loading={loadingStats} />
                <StatItem label="Active Parts" value={stats.total_parts} color="text-emerald-600" loading={loadingStats} />
                <StatItem label="Unlinked Parts" value={stats.unlinked_parts} color="text-orange-500" loading={loadingStats} />
              </div>
              <p className="mt-8 text-xs text-slate-400 leading-relaxed">
                Unlinked parts are components not yet assigned to a machine.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Small helper component for Stats
const StatItem = ({ label, value, color, loading }) => (
  <div className="flex justify-between items-center border-b border-slate-50 pb-3">
    <span className="text-slate-500 text-sm font-medium">{label}</span>
    {loading ? (
      <div className="h-6 w-10 bg-slate-100 animate-pulse rounded"></div>
    ) : (
      <span className={`font-mono text-xl font-bold ${color}`}>{value.toLocaleString()}</span>
    )}
  </div>
);

export default LandingPage;