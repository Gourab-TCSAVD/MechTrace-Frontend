import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from "./Navbar";
import LandingPage from "./Landing";
import Machines from "./Machines";
import Parts from "./Parts";
import NotFound from './NotFound';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main>
          <Routes>
            {/* The landing page acts as the Dashboard */}
            <Route path="/" element={<LandingPage />} />
            
            <Route path="/machines" element={<Machines />} />
            
            <Route path="/parts" element={<Parts />} />
            
            {/* Optional: 404 Redirect */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
