import { Link } from 'react-router-dom';
import { Settings, ArrowLeft, Home, Construction,Wrench } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full text-center">
        {/* Animated Icon Composition */}
        <div className="relative flex justify-center mb-8">
          <div className="absolute animate-spin-slow opacity-10">
            <Settings size={140} className="text-slate-900" />
          </div>
          <div className="relative flex items-center justify-center">
            <Construction size={80} className="text-blue-600 mb-4" />
          </div>
        </div>

        {/* Text Content */}
        <h1 className="text-9xl font-black text-slate-200 mb-2">404</h1>
        <h2 className="text-3xl font-bold text-slate-800 mb-4">
          Component Not Found
        </h2>
        <p className="text-slate-500 text-lg mb-10 max-w-md mx-auto">
          The page you are trying to access is not available
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
          >
            <Home size={18} />
            Back to Dashboard
          </Link>
          
          <button 
            onClick={() => window.history.back()}
            className="flex items-center gap-2 bg-white text-slate-700 border border-slate-200 px-8 py-3 rounded-xl font-semibold hover:bg-slate-50 transition-all"
          >
            <ArrowLeft size={18} />
            Previous Page
          </button>
        </div>

      </div>
    </div>
  );
};

export default NotFound;