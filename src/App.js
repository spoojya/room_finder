import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import OwnerDashboard from "./pages/OwnerDashboard";
// import AddRoom from "./pages/AddRoom"; // optional if you still use it

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Landing page (FIRST PAGE) */}
        <Route path="/" element={<Landing />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Tenant Home */}
        <Route path="/home" element={<Home />} />

        {/* Owner Dashboard */}
        <Route path="/owner/dashboard" element={<OwnerDashboard />} />

        {/* Optional: Add Room page if needed separately */}
        {/* <Route path="/owner/add-room" element={<AddRoom />} /> */}

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
