
import React from "react";
import {
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

import Home from "./Home.jsx";
import About from "./About.jsx";
import BookTable from "./BookTable.jsx";
import AdminDashboard from "./AdminDashboard.jsx";

import "./App.css";

function App() {
  const location = useLocation();

  // Hide common Header and Footer on the admin page
  const isAdmin = location.pathname === "/admin";

  return (
    <div className="app-container">
      {!isAdmin && <Header />}

      <main className="app-main">
        <Routes>
          {/* Home Page */}
          <Route path="/" element={<Home />} />

          {/* About Page */}
          <Route path="/about" element={<About />} />

          {/* Table Booking Page */}
          <Route path="/book-table" element={<BookTable />} />

          {/* Admin Dashboard */}
          <Route path="/admin" element={<AdminDashboard />} />

          {/* Redirect unknown routes to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {!isAdmin && <Footer />}
    </div>
  );
}

export default App;
