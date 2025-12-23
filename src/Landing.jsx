import { useState } from "react";
import Navbar from "./Navbar";
import PartSearch from "./PartSearch";
import RegisterMachine from "./RegisterMachine";
import AddPart from "./AddPart";
import MachinePartsList from "./MachinePartsList";
import { Cpu, PlusCircle, Search, ClipboardList,Factory } from "lucide-react";

const LandingPage = () => {
  const [activeComponent, setActiveComponent] = useState("partSearch");

  const handleButtonClick = (component) => {
    setActiveComponent(component);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Operations Dashboard
          </h1>
          <p className="text-slate-600 mt-2">
            Manage your industrial machines and specialized parts inventory.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            
            {/* Display Area for Active Component */}
            <div className="transition-all duration-300">
              {activeComponent === "partSearch" && <PartSearch />}
              {activeComponent === "registerMachine" && <RegisterMachine />}
              {activeComponent === "addNewPart" && <AddPart />}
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
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Factory size={18} className="text-slate-400" />
                Quick Stats
              </h3>
              <div className="space-y-4">
                <StatItem label="Total Machines" value="24" color="text-blue-600" />
                <StatItem label="Active Parts" value="1,402" color="text-emerald-600" />
                <StatItem label="Unlinked Parts" value="12" color="text-orange-500" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Small helper component for Stats
const StatItem = ({ label, value, color }) => (
  <div className="flex justify-between items-center border-b border-slate-50 pb-2">
    <span className="text-slate-500 text-sm font-medium">{label}</span>
    <span className={`font-mono font-bold ${color}`}>{value}</span>
  </div>
);

export default LandingPage;