import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Departments from "./pages/Departments";
import AddDepartment from "./pages/AddDepartment";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container mx-auto p-4">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/add-department" element={<AddDepartment />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
