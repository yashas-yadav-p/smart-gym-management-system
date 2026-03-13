import { Routes, Route } from "react-router-dom";

import Plans from "./components/Plans";
import Dashboard from "./components/Dashboard";
import Admin from "./components/Admin";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
function App() {

  return (

    <div className="bg-gray-900 min-h-screen text-white">

      <Navbar />

      <Routes>

        <Route path="/" element={<Plans />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />

      </Routes>

    </div>

  );
}

export default App;