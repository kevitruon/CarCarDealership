import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function MainPage() {
  const [counts, setCounts] = useState({ autos: "—", sales: "—", appointments: "—" });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [autosRes, salesRes, apptRes] = await Promise.allSettled([
          fetch("http://localhost:8100/api/automobiles/"),
          fetch("http://localhost:8090/api/sales/"),
          fetch("http://localhost:8080/api/appointments/"),
        ]);

        const autosCount =
          autosRes.status === "fulfilled" && autosRes.value.ok
            ? (await autosRes.value.json()).autos?.length ?? "—"
            : "—";

        const salesCount =
          salesRes.status === "fulfilled" && salesRes.value.ok
            ? (await salesRes.value.json()).sales?.length ?? "—"
            : "—";

        const apptCount =
          apptRes.status === "fulfilled" && apptRes.value.ok
            ? (await apptRes.value.json()).appointment?.length ?? "—"
            : "—";

        setCounts({ autos: autosCount, sales: salesCount, appointments: apptCount });
      } catch (_) {}
    };
    fetchCounts();
  }, []);

  return (
    <div style={{ margin: "0 -12px" }}>
      {/* Hero */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7 animate-in">
              <div className="hero-badge">
                <i className="bi bi-star-fill"></i>
                Premium Dealership Management
              </div>
              <h1 className="hero-title">Manage Your<br />Dealership Smarter</h1>
              <p className="hero-subtitle">
                CarCar brings inventory, sales, and service into one powerful platform —
                giving your team the tools to deliver exceptional customer experiences.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/automobiles" className="btn btn-light btn-cc-icon fw-semibold px-4 py-2">
                  <i className="bi bi-car-front"></i>
                  Browse Inventory
                </Link>
                <Link to="/add-sale" className="btn btn-outline-light btn-cc-icon fw-semibold px-4 py-2">
                  <i className="bi bi-plus-lg"></i>
                  New Sale
                </Link>
              </div>
            </div>
            <div className="col-lg-5 d-none d-lg-flex justify-content-end">
              <div style={{ fontSize: "10rem", opacity: 0.18, userSelect: "none" }}>🚗</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-section">
        <div className="container">
          <div className="row g-0">
            <div className="col-4">
              <div className="stat-item border-end">
                <div className="stat-value">{counts.autos}</div>
                <div className="stat-label">Vehicles in Stock</div>
              </div>
            </div>
            <div className="col-4">
              <div className="stat-item border-end">
                <div className="stat-value">{counts.sales}</div>
                <div className="stat-label">Total Sales</div>
              </div>
            </div>
            <div className="col-4">
              <div className="stat-item">
                <div className="stat-value">{counts.appointments}</div>
                <div className="stat-label">Appointments</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-700" style={{ fontWeight: 700, fontSize: "1.6rem" }}>
              Everything You Need
            </h2>
            <p className="text-muted" style={{ fontSize: "0.95rem" }}>
              Three integrated modules to run your dealership end-to-end.
            </p>
          </div>
          <div className="row g-4">
            {/* Inventory Card */}
            <div className="col-md-4 animate-in-delay-1">
              <div className="feature-card">
                <div className="feature-icon feature-icon-green">
                  <i className="bi bi-car-front-fill"></i>
                </div>
                <div className="feature-title">Inventory</div>
                <div className="feature-desc">
                  Track your full vehicle lineup — manufacturers, models, and individual automobiles with VIN-level detail.
                </div>
                <div className="feature-links">
                  <Link to="/automobiles" className="feature-link">
                    <i className="bi bi-arrow-right-short"></i>
                    View automobiles
                  </Link>
                  <Link to="/models" className="feature-link">
                    <i className="bi bi-arrow-right-short"></i>
                    Browse models
                  </Link>
                  <Link to="/create-auto" className="feature-link">
                    <i className="bi bi-arrow-right-short"></i>
                    Add new vehicle
                  </Link>
                </div>
              </div>
            </div>

            {/* Sales Card */}
            <div className="col-md-4 animate-in-delay-2">
              <div className="feature-card">
                <div className="feature-icon feature-icon-blue">
                  <i className="bi bi-graph-up-arrow"></i>
                </div>
                <div className="feature-title">Sales</div>
                <div className="feature-desc">
                  Manage customers, salespeople, and the complete sales pipeline from first contact to closed deal.
                </div>
                <div className="feature-links">
                  <Link to="/sale" className="feature-link">
                    <i className="bi bi-arrow-right-short"></i>
                    View all sales
                  </Link>
                  <Link to="/customer" className="feature-link">
                    <i className="bi bi-arrow-right-short"></i>
                    Manage customers
                  </Link>
                  <Link to="/sales-history" className="feature-link">
                    <i className="bi bi-arrow-right-short"></i>
                    Sales history
                  </Link>
                </div>
              </div>
            </div>

            {/* Service Card */}
            <div className="col-md-4 animate-in-delay-3">
              <div className="feature-card">
                <div className="feature-icon feature-icon-amber">
                  <i className="bi bi-wrench-adjustable"></i>
                </div>
                <div className="feature-title">Service</div>
                <div className="feature-desc">
                  Schedule service appointments, track technicians, and identify VIP customers who purchased from you.
                </div>
                <div className="feature-links">
                  <Link to="/service-appointment" className="feature-link">
                    <i className="bi bi-arrow-right-short"></i>
                    View appointments
                  </Link>
                  <Link to="/create-service-appointment" className="feature-link">
                    <i className="bi bi-arrow-right-short"></i>
                    Book appointment
                  </Link>
                  <Link to="/service-history" className="feature-link">
                    <i className="bi bi-arrow-right-short"></i>
                    Service history
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="pb-5">
        <div className="container">
          <div className="cc-card">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3" style={{ fontSize: "1rem" }}>
                <i className="bi bi-lightning-charge-fill text-warning me-2"></i>
                Quick Actions
              </h5>
              <div className="row g-2">
                {[
                  { to: "/create-auto",                icon: "bi-plus-circle",    label: "Add Vehicle",         variant: "btn-outline-success" },
                  { to: "/add-sale",                   icon: "bi-currency-dollar", label: "Record Sale",         variant: "btn-outline-primary" },
                  { to: "/create-service-appointment", icon: "bi-calendar-plus",  label: "Book Service",        variant: "btn-outline-warning" },
                  { to: "/add-customer",               icon: "bi-person-plus",    label: "New Customer",        variant: "btn-outline-secondary" },
                  { to: "/create-manufacture",         icon: "bi-building",       label: "Add Manufacturer",    variant: "btn-outline-secondary" },
                  { to: "/add-technician",             icon: "bi-person-gear",    label: "Add Technician",      variant: "btn-outline-secondary" },
                ].map(({ to, icon, label, variant }) => (
                  <div className="col-6 col-sm-4 col-md-2" key={to}>
                    <Link
                      to={to}
                      className={`btn ${variant} btn-sm w-100 d-flex align-items-center justify-content-center gap-1 py-2`}
                    >
                      <i className={`bi ${icon}`}></i>
                      <span style={{ fontSize: "0.8rem" }}>{label}</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MainPage;
