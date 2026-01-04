import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';

const initialForm = {
  fullName: "",
  className: "",
  college: "",
  address: "",
  language: "",
  aadhar: "",
  email: "",
  phone: "",
};

const Documentation = () => {
  const [form, setForm] = useState(initialForm);
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("docEntries");
    if (stored) setEntries(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("docEntries", JSON.stringify(entries));
  }, [entries]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
    setError("");
    setSuccess("");
  };

  const validate = () => {
    if (!form.fullName.trim()) return "Name is required.";
    if (!form.className.trim()) return "Class is required.";
    if (!form.college.trim()) return "College is required.";
    if (!form.aadhar.trim()) return "Aadhar is required.";
    if (!/^[0-9]{12}$/.test(form.aadhar)) return "Aadhar must be 12 digits.";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    const newEntry = { ...form, id: Date.now() };
    setEntries((s) => [newEntry, ...s]);
    setForm(initialForm);
    setSuccess("Saved successfully.");
  };

  const handleDelete = (id) => {
    setEntries((s) => s.filter((x) => x.id !== id));
  };

  return (
    <div className="container mx-auto p-6 relative">
    {/* Close Button */}
         <button
            onClick={() => navigate('/')}
            aria-label="Back to Home"
            className="absolute right-4 top-4 text-lg bg-neutral-800 text-white px-3 py-1 rounded cursor-pointer hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/40 transition ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            ✕
          </button>

      <h1 className="text-2xl font-bold mb-4">Documentation / Student Details</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="e.g., Rahul Sharma"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Class</label>
          <input
            name="className"
            value={form.className}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="e.g., 12th"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">College</label>
          <input
            name="college"
            value={form.college}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="College name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Language</label>
          <input
            name="language"
            value={form.language}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Primary language"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Address</label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            rows={3}
            placeholder="Full address"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Aadhar (12 digits)</label>
          <input
            name="aadhar"
            value={form.aadhar}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="123412341234"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Phone</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Optional"
          />
        </div>

        <div className="md:col-span-2 flex items-center space-x-4 mt-2">
          <button type="submit" className="px-4 py-2 bg-orange-500 text-white rounded">Save</button>
          <button
            type="button"
            onClick={() => setForm(initialForm)}
            className="px-4 py-2 border rounded"
          >
            Reset
          </button>
          {error && <div className="text-red-500">{error}</div>}
          {success && <div className="text-green-500">{success}</div>}
        </div>
      </form>

      <hr className="my-6" />

      <h2 className="text-xl font-semibold mb-3">Saved Entries</h2>
      {entries.length === 0 && <p className="text-sm text-neutral-400">No entries yet.</p>}

      <div className="space-y-4">
        {entries.map((en) => (
          <div key={en.id} className="p-4 border rounded">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-semibold">{en.fullName} — {en.className}</div>
                <div className="text-sm text-neutral-500">{en.college} • {en.language}</div>
                <div className="text-sm mt-2">{en.address}</div>
                <div className="text-sm mt-1">Aadhar: {en.aadhar}</div>
                {en.email && <div className="text-sm">Email: {en.email}</div>}
                {en.phone && <div className="text-sm">Phone: {en.phone}</div>}
              </div>
              <div>
                <button onClick={() => handleDelete(en.id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Documentation;
