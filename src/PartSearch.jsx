import { useState } from "react";
import axios from "axios";
import { Search, FileText, AlertCircle } from "lucide-react";

const PartSearch = () => {
  const [partNumber, setPartNumber] = useState("");
  const [part, setPart] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    setError("");
    setPart(null);
    try {
      const response = await axios.get(
        `http://localhost:8000/parts/${partNumber}`
      );
      setPart(response.data);
    } catch (err) {
      setError("Part not found. Please check the number.");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-slate-100">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Search size={20} /> Search Part Catalog
      </h2>
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter Part Number (e.g. SN-990)"
          className="flex-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          value={partNumber}
          onChange={(e) => setPartNumber(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Search
        </button>
      </form>

      {error && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg">
          <AlertCircle size={18} /> {error}
        </div>
      )}

      {part && (
        <div className="border-t pt-4 animate-in fade-in duration-500">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-bold text-slate-800">{part.name}</h3>
              <p className="text-sm text-slate-500">ID: {part.uuid}</p>
              <p className="mt-2 text-slate-600">{part.description}</p>
            </div>
            <a
              href={`http://localhost:8000/parts/${part.uuid}/drawing`} 
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-2 rounded hover:bg-slate-200 transition"
            >
              <FileText size={18} /> View PDF
            </a>
          </div>
        </div>
      )}
    </div>
  );
};




export default PartSearch;
