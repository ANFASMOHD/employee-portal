import { useState } from "react";
import { addDepartment } from "../api/employeeApi";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

export default function AddDepartment() {
  const [form, setForm] = useState({ dept_name: "", description: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDepartment(form);
      toast.success("Department added successfully!");
      navigate("/departments");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error adding department");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          Add Department
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="dept_name"
              className="block text-gray-700 font-medium mb-1"
            >
              Department Name
            </label>
            <input
              id="dept_name"
              name="dept_name"
              placeholder="Enter department name"
              value={form.dept_name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-gray-700 font-medium mb-1"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              placeholder="Enter department description"
              value={form.description}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-3 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-gray-800 text-white font-semibold py-3 rounded-md hover:bg-gray-900 transition duration-200"
          >
            Add Department
          </button>
        </form>
      </div>
    </div>
  );
}
