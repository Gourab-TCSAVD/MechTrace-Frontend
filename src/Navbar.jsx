import { Settings } from "lucide-react";
import { NavLink, Link } from "react-router-dom";

const Navbar = () => {
  // Helper function to handle active styles
  const navLinkStyles = ({ isActive }) => 
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive 
        ? "bg-blue-600 text-white" 
        : "text-slate-300 hover:bg-slate-700 hover:text-white"
    }`;

  return (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Section - Clickable to Landing Page */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Settings className="text-blue-400" />
            <span className="font-bold text-xl tracking-tight">MechTrace</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={navLinkStyles}>
                Dashboard
              </NavLink>
              
              <NavLink to="/machines" className={navLinkStyles}>
                Machines
              </NavLink>
              
              <NavLink to="/parts" className={navLinkStyles}>
                Parts
              </NavLink>
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;