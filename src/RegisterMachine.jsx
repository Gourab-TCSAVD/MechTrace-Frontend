import { useState } from "react";
import axios from "axios";
import { Cpu } from "lucide-react";

const RegisterMachine = () => {
  const [formData, setFormData] = useState({
    name: "",
    site: "",
    description: "",
  });
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/machines/", formData);
      setStatus("Success!");
      setFormData({ name: "", site: "", description: "" });
      setTimeout(() => setStatus(""), 3000);
    } catch (err) {
      setStatus("Error saving machine");
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md border border-slate-100">
      <div className="flex items-center gap-2 mb-4 text-blue-600">
        <Cpu size={24} />
        <h3 className="text-lg font-bold text-slate-800">Register Machine</h3>
      </div>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          className="w-full p-2 border rounded-md"
          placeholder="Machine Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <input
          className="w-full p-2 border rounded-md"
          placeholder="Site Location"
          value={formData.site}
          onChange={(e) => setFormData({ ...formData, site: e.target.value })}
          required
        />
        <textarea
          className="w-full p-2 border rounded-md"
          placeholder="Description"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          {status || "Save Machine"}
        </button>
      </form>
    </div>
  );
};

export default RegisterMachine;
