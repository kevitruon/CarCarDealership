import React, { useEffect, useState } from "react";

function AppointmentList() {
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

  const cancelStatus = async (id) => {
    await fetch(`http://localhost:8080/api/appointments/${id}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ finished: "" }),
    });
    getData();
  };

  const finishStatus = async (id) => {
    await fetch(`http://localhost:8080/api/appointments/${id}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ finished: true }),
    });
    getData();
  };

  const active = appointments.filter(
    (a) => a.finished === false &&
    a.vin.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <div className="container my-5 animate-in">
      <div className="cc-card">
        <div className="card-header d-flex align-items-center justify-content-between">
          <div>
            <h1 className="cc-page-title">
              <i className="bi bi-calendar-check me-2 text-success"></i>
              Service Appointments
            </h1>
            <p className="cc-page-subtitle mt-1">
              {active.length} active appointment{active.length !== 1 ? "s" : ""}
            </p>
          </div>
          <a href="/create-service-appointment" className="btn btn-cc-primary btn-cc-icon d-none d-sm-flex">
            <i className="bi bi-plus-lg"></i>
            New Appointment
          </a>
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

          {active.length === 0 ? (
            <div className="cc-empty">
              <i className="bi bi-calendar-check"></i>
              <p>No active appointments.</p>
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
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {active.map((appt) => (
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
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger btn-cc-icon"
                            onClick={() => cancelStatus(appt.id)}
                          >
                            <i className="bi bi-x-lg"></i>
                            Cancel
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-success btn-cc-icon"
                            onClick={() => finishStatus(appt.id)}
                          >
                            <i className="bi bi-check-lg"></i>
                            Finish
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AppointmentList;
