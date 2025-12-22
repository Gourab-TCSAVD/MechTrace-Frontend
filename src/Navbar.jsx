import { Settings } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Settings className="text-blue-400" />
            <span className="font-bold text-xl tracking-tight">MechTrace</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a
                href="#"
                className="hover:bg-slate-700 px-3 py-2 rounded-md text-sm font-medium"
              >
                Dashboard
              </a>
              <a
                href="#"
                className="hover:bg-slate-700 px-3 py-2 rounded-md text-sm font-medium"
              >
                Machines
              </a>
              <a
                href="#"
                className="hover:bg-slate-700 px-3 py-2 rounded-md text-sm font-medium"
              >
                Parts
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
