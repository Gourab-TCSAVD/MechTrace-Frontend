import { useState } from "react";
import Navbar from "./Navbar";
import PartSearch from "./PartSearch";
import RegisterMachine from "./RegisterMachine";
import AddPart from "./AddPart";
import MachinePartsList from "./MachinePartsList";
import { Cpu, Package } from "lucide-react";

const LandingPage = () => {
  const [activeComponent, setActiveComponent] = useState("partSearch"); // Initial state is PartSearch

  const handleButtonClick = (component) => {
    setActiveComponent(component);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold text-slate-900">
            Operations Dashboard
          </h1>
          <p className="text-slate-600">
            Manage your industrial machines and specialized parts.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Search & Quick Actions */}
          <div className="lg:col-span-2 space-y-8">
            {/* Conditional rendering */}
            {activeComponent === "partSearch" && <PartSearch />}
            {activeComponent === "registerMachine" && <RegisterMachine />}
            {activeComponent === "addNewPart" && <AddPart />}
            {activeComponent === "machinePartsList" && <MachinePartsList />}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className="p-6 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 cursor-pointer transition"
                onClick={() => handleButtonClick("registerMachine")}
              >
                <Cpu className="mb-4" size={32} />
                <h3 className="text-lg font-bold">Register Machine</h3>
                <p className="text-blue-100 text-sm">
                  Add a new unit to a specific site location.
                </p>
              </div>
              <div
                className="p-6 bg-emerald-600 text-white rounded-xl shadow-lg hover:bg-emerald-700 cursor-pointer transition"
                onClick={() => handleButtonClick("addNewPart")}
              >
                <Package className="mb-4" size={32} />
                <h3 className="text-lg font-bold">Add New Part</h3>
                <p className="text-emerald-100 text-sm">
                  Upload part specs and technical PDF drawings.
                </p>
              </div>
              <div
                className="p-6 bg-emerald-600 text-white rounded-xl shadow-lg hover:bg-emerald-700 cursor-pointer transition"
                onClick={() => handleButtonClick("partSearch")}
              >
                <Package className="mb-4" size={32} />
                <h3 className="text-lg font-bold">Search By Part</h3>
                <p className="text-emerald-100 text-sm">
                   Use the part search to find and manage existing parts in your inventory.
                </p>
              </div>
              <div
                className="p-6 bg-emerald-600 text-white rounded-xl shadow-lg hover:bg-emerald-700 cursor-pointer transition"
                onClick={() => handleButtonClick("machinePartsList")}
              >
                <Package className="mb-4" size={32} />
                <h3 className="text-lg font-bold">Search By Machine and Site</h3>
                <p className="text-emerald-100 text-sm">
                   Use the machine name and site to find and manage existing parts in your inventory.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Stats/Sidebar */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-800 mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Total Machines</span>
                  <span className="font-mono font-bold text-blue-600">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Active Parts</span>
                  <span className="font-mono font-bold text-blue-600">
                    1,402
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Unlinked Parts</span>
                  <span className="font-mono font-bold text-orange-500">
                    12
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
