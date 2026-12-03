import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import './App.css'
import Login from "./Login";
import Attendence from "./pages/Attendence";
import Marks from "./pages/Marks";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import Admin from "./pages/Admin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/attendence" element={<Attendence />} />
        <Route path="/attendance" element={<Attendence />} />
        <Route path="/marks" element={<Marks />} />
        <Route path="/home" element={<Home />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
