import React, { useEffect, useState } from "react";

const STATUS_CONFIG = {
  null:  { label: "Canceled",  className: "cc-badge-danger",    icon: "bi-x-circle-fill" },
  true:  { label: "Completed", className: "cc-badge-success",   icon: "bi-check-circle-fill" },
  false: { label: "Scheduled", className: "cc-badge-info",      icon: "bi-clock-fill" },
};

function AppointmentHist() {
  const [appointments, setAppointments] = useState([]);
  const [searchValue, setSearchValue] = useState("");

  const getData = async () => {
    const response = await fetch("http://localhost:8080/api/appointments/");
    if (response.ok) {
      const data = await response.json();
      setAppointments(data.appointment);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filtered = appointments.filter((a) =>
    a.vin.toLowerCase().includes(searchValue.toLowerCase())
  );

  const statusKey = (finished) =>
    finished === null ? "null" : finished === true ? "true" : "false";

  return (
    <div className="container my-5 animate-in">
      <div className="cc-card">
        <div className="card-header d-flex align-items-center justify-content-between">
          <div>
            <h1 className="cc-page-title">
              <i className="bi bi-clock-history me-2 text-success"></i>
              Service History
            </h1>
            <p className="cc-page-subtitle mt-1">{filtered.length} record{filtered.length !== 1 ? "s" : ""}</p>
          </div>
        </div>
        <div className="card-body">
          <div className="cc-toolbar">
            <div className="cc-search">
              <i className="bi bi-search"></i>
              <input
                type="text"
                className="form-control"
                placeholder="Search by VIN…"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="cc-empty">
              <i className="bi bi-clock-history"></i>
              <p>No service history found.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table cc-table">
                <thead>
                  <tr>
                    <th>VIN</th>
                    <th>VIP</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Technician</th>
                    <th>Reason</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((appt) => {
                    const status = STATUS_CONFIG[statusKey(appt.finished)];
                    return (
                      <tr key={appt.id}>
                        <td>
                          <span className="font-monospace fw-semibold" style={{ fontSize: "0.85rem" }}>
                            {appt.vin}
                          </span>
                        </td>
                        <td>
                          {appt.vip ? (
                            <span className="cc-badge cc-badge-warning">
                              <i className="bi bi-star-fill"></i>
                              VIP
                            </span>
                          ) : (
                            <span className="cc-badge cc-badge-secondary">Standard</span>
                          )}
                        </td>
                        <td>{appt.owner}</td>
                        <td>{appt.date}</td>
                        <td>{appt.time}</td>
                        <td>{appt.technician.first_name} {appt.technician.last_name}</td>
                        <td className="text-muted" style={{ maxWidth: 180 }}>
                          <span style={{ fontSize: "0.85rem" }}>{appt.reason}</span>
                        </td>
                        <td>
                          <span className={`cc-badge ${status.className}`}>
                            <i className={`bi ${status.icon}`}></i>
                            {status.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AppointmentHist;
