import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./AdminDashboard.css";

const API_URL = "http://localhost:5000/api/bookings";

function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Fetch bookings from the backend
  const fetchBookings = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load bookings.");
      }

      const data = await response.json();

      setBookings(Array.isArray(data) ? data : data.bookings || []);
    } catch (err) {
      setError(
        "Cannot connect to the backend. Please check your server."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Update booking status
  const updateStatus = async (id, status) => {
    setNotice("");
    setError("");

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed.");
      }

      setBookings((previous) =>
        previous.map((booking) =>
          booking._id === id
            ? { ...booking, ...(data.booking || {}), status }
            : booking
        )
      );

      setNotice(`Booking ${status.toLowerCase()} successfully.`);
    } catch (err) {
      setError(err.message || "Unable to update booking.");
    }
  };

  // Delete booking
  const deleteBooking = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!confirmed) return;

    setNotice("");
    setError("");

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || "Delete failed.");
      }

      setBookings((previous) =>
        previous.filter((booking) => booking._id !== id)
      );

      setNotice("Booking deleted successfully.");
    } catch (err) {
      setError(err.message || "Unable to delete booking.");
    }
  };

  // Search and filter
  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const searchText = search.toLowerCase();

      const matchesSearch = [
        booking.name,
        booking.email,
        booking.phone,
      ].some((value) =>
        String(value || "").toLowerCase().includes(searchText)
      );

      const matchesStatus =
        filterStatus === "All" ||
        (booking.status || "Pending") === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, filterStatus]);

  // Dashboard statistics
  const totalBookings = bookings.length;

  const pendingBookings = bookings.filter(
    (booking) => (booking.status || "Pending") === "Pending"
  ).length;

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "Confirmed"
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "Cancelled"
  ).length;

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <Link to="/" className="admin-logo">
          Taste<span>House</span>
        </Link>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          <Link to="/" className="sidebar-link">
            🏠 Home
          </Link>

          <Link to="/about" className="sidebar-link">
            ℹ️ About
          </Link>

          <Link to="/book-table" className="sidebar-link">
            📅 Book a Table
          </Link>

          <a href="#reservations" className="sidebar-link active">
            📋 Reservations
          </a>
        </nav>

        <div className="sidebar-bottom">
          <p>Restaurant Admin</p>
          <span>Manage your reservations</span>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-eyebrow">RESTAURANT MANAGEMENT</p>
            <h1>Admin Dashboard</h1>
            <p>Manage your restaurant bookings in one place.</p>
          </div>

          <button
            className="refresh-btn"
            onClick={fetchBookings}
            disabled={loading}
          >
            ↻ Refresh
          </button>
        </header>

        {/* Messages */}
        {error && (
          <div className="admin-error" role="alert">
            {error}
          </div>
        )}

        {notice && (
          <div className="admin-notice" role="status">
            {notice}
          </div>
        )}

        {/* Statistics */}
        <section className="admin-stats">
          <article className="stat-card stat-total">
            <span className="stat-icon">📋</span>
            <p>Total Bookings</p>
            <h2>{totalBookings}</h2>
          </article>

          <article className="stat-card stat-pending">
            <span className="stat-icon">⏳</span>
            <p>Pending</p>
            <h2>{pendingBookings}</h2>
          </article>

          <article className="stat-card stat-confirmed">
            <span className="stat-icon">✅</span>
            <p>Confirmed</p>
            <h2>{confirmedBookings}</h2>
          </article>

          <article className="stat-card stat-cancelled">
            <span className="stat-icon">❌</span>
            <p>Cancelled</p>
            <h2>{cancelledBookings}</h2>
          </article>
        </section>

        {/* Reservation Management */}
        <section className="reservations-section" id="reservations">
          <div className="reservations-heading">
            <div>
              <h2>Reservation Management</h2>
              <p>View and manage customer reservations.</p>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="admin-controls">
            <input
              type="search"
              placeholder="Search by name, email, or phone..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search bookings"
            />

            <select
              value={filterStatus}
              onChange={(event) => setFilterStatus(event.target.value)}
              aria-label="Filter bookings by status"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* Booking Table */}
          <div className="admin-table-wrapper">
            <table className="admin-booking-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Phone</th>
                  <th>Date & Time</th>
                  <th>Guests</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="admin-empty">
                      Loading bookings...
                    </td>
                  </tr>
                ) : filteredBookings.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="admin-empty">
                      No bookings found.
                    </td>
                  </tr>
                ) : (
                  filteredBookings.map((booking) => {
                    const status = booking.status || "Pending";

                    return (
                      <tr key={booking._id}>
                        <td>
                          <strong>{booking.name || "N/A"}</strong>
                          <small>{booking.email || ""}</small>
                        </td>

                        <td>{booking.phone || "N/A"}</td>

                        <td>
                          {booking.date
                            ? new Date(
                                `${booking.date.slice(0, 10)}T00:00:00`
                              ).toLocaleDateString()
                            : "N/A"}
                          <small>{booking.time || ""}</small>
                        </td>

                        <td>{booking.guests ?? "N/A"}</td>

                        <td>
                          <span
                            className={`status-badge status-${status.toLowerCase()}`}
                          >
                            {status}
                          </span>
                        </td>

                        <td>
                          <div className="admin-actions">
                            {status === "Pending" && (
                              <>
                                <button
                                  className="action-confirm"
                                  onClick={() =>
                                    updateStatus(booking._id, "Confirmed")
                                  }
                                >
                                  Confirm
                                </button>

                                <button
                                  className="action-cancel"
                                  onClick={() =>
                                    updateStatus(booking._id, "Cancelled")
                                  }
                                >
                                  Cancel
                                </button>
                              </>
                            )}

                            <button
                              className="action-delete"
                              onClick={() => deleteBooking(booking._id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <p className="admin-results-count">
            Showing {filteredBookings.length} of {totalBookings} bookings
          </p>
        </section>

        <footer className="admin-footer">
          © {new Date().getFullYear()} TasteHouse Restaurant Management
        </footer>
      </main>
    </div>
  );
}

export default AdminDashboard;