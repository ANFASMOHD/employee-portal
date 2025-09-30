import { useEffect, useState } from "react";
import { getDepartments, deleteDepartment } from "../api/employeeApi";
import toast, { Toaster } from "react-hot-toast";

export default function Departments() {
  const [departments, setDepartments] = useState([]);

  const fetchDepartments = async () => {
    try {
      const res = await getDepartments();
      setDepartments(res.data);
      console.log("Departments Response:", res.data);
    } catch (err) {
      toast.error("Failed to fetch departments");
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDepartment(id);
      toast.success("Department deleted successfully!");
      fetchDepartments();
    } catch (err) {
      toast.error("Failed to delete department");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Toaster */}
      <Toaster position="top-center" reverseOrder={false} />

      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Departments
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-400 shadow-lg rounded-lg overflow-hidden">
          <thead className="bg-gray-200">
            <tr>
              <th
                scope="col"
                className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider"
              >
                Name
              </th>
              <th
                scope="col"
                className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider"
              >
                Description
              </th>
              <th
                scope="col"
                className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider hidden md:table-cell"
              >
                Updated At
              </th>
              <th
                scope="col"
                className="px-4 sm:px-6 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider"
              >
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-400">
            {departments.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="text-center py-6 text-gray-400 italic"
                >
                  No departments found.
                </td>
              </tr>
            ) : (
              departments.map((dept, index) => (
                <tr
                  key={dept._id}
                  className={`transition hover:bg-gray-50 ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-gray-900 font-medium">
                    {dept.department || dept.name}
                  </td>
                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-gray-700">
                    {dept.description}
                  </td>
                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-gray-500 text-sm hidden md:table-cell">
                    {new Date(dept.updatedAt).toLocaleString()}
                  </td>
                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-center">
                    <button
                      onClick={() => handleDelete(dept._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg shadow-sm transition duration-200"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards for Small Screens */}
      <div className="md:hidden mt-6 space-y-4">
        {departments.length === 0 && (
          <p className="text-center text-gray-400 italic">No departments found.</p>
        )}
        {departments.map((dept) => (
          <div
            key={dept._id}
            className="bg-white shadow-md rounded-lg p-4 flex flex-col space-y-2"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-gray-900 font-semibold">
                {dept.department || dept.name}
              </h3>
              <button
                onClick={() => handleDelete(dept._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg shadow-sm transition duration-200"
              >
                Delete
              </button>
            </div>
            <p className="text-gray-700">{dept.description}</p>
            <p className="text-gray-500 text-sm">
              Updated: {new Date(dept.updatedAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
