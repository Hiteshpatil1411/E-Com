import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminLogin from "./Coms/admin/AdminLogin";
import AdminRegister from "./Coms/admin/AdminRegister";
import Dashborad from "./Coms/admin/Dashborad";
import ProtectedRoute from "./Coms/auth/ProtectedRoute";
import AddProduct from "./Coms/admin/AddProduct";
import ViewProducts from "./Coms/admin/ViewProducts";
import Home from "./Coms/Home";
import EditProduct from "./Coms/admin/EditProduct";
import DashboardHome from "./Coms/admin/DashboardHome";



function App() {
  return (
    <Router>
      <Routes>
        {/* Public route */}
        <Route path="/" element={<Home />} />

        {/* Admin routes */}
        <Route path="/admin/" element={<AdminLogin/>} />
        <Route path="/admin/register" element={<AdminRegister/>} />
        <Route
          path="/dashborad"
          element={
            <ProtectedRoute>
              <Dashborad />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
           <Route path="add" element={<AddProduct />} />
           <Route path="view" element={<ViewProducts />} />
           <Route path="edit/:id" element={<EditProduct />} />
          </Route>

      </Routes>
    </Router>
  );
}

export default App;
