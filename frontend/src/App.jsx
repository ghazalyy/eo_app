import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import ServicesList from "./pages/admin/ServicesList";
import ServiceCreate from "./pages/admin/ServiceCreate";
import BookingsList from "./pages/admin/BookingsList"; 
import Home from "./pages/public/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="services" element={<ServicesList />} />
          <Route path="services/new" element={<ServiceCreate />} />
          <Route path="bookings" element={<BookingsList />} /> {/* Pasang Disini */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;