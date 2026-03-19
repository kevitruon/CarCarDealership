import React, { useState, useEffect } from "react";

function AppointmentForm() {
  const [tech, setTech] = useState([]);
  const [formData, setFormData] = useState({
    vin: "",
    owner: "",
    date: "",
    time: "",
    technician: "",
    reason: "",
  });
  const [success, setSuccess] = useState(false);

  const getData = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/technicians/");
      if (response.ok) {
        const data = await response.json();
        setTech(data.technician);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch("http://localhost:8080/api/appointments/", {
        method: "POST",
        body: JSON.stringify(formData),
        headers: { "Content-Type": "application/json" },
      });
      if (response.ok) {
        setFormData({ vin: "", owner: "", date: "", time: "", technician: "", reason: "" });
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        console.error("Error:", response.status, response.statusText);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleFormChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  return (
    <div className="container my-5 animate-in">
      <div className="cc-form-wrapper" style={{ maxWidth: 620 }}>
        {success && (
          <div className="alert alert-success d-flex align-items-center gap-2 mb-3" role="alert">
            <i className="bi bi-check-circle-fill"></i>
            Appointment booked successfully!
            <button type="button" className="btn-close ms-auto" onClick={() => setSuccess(false)}></button>
          </div>
        )}
        <div className="cc-form-card">
          <div className="d-flex align-items-center gap-2 mb-1">
            <i className="bi bi-calendar-plus text-success fs-4"></i>
            <h1 className="cc-form-title">Book Service Appointment</h1>
          </div>
          <div className="cc-form-divider"></div>

          <form onSubmit={handleSubmit}>
            <div className="row g-3 mb-3">
              <div className="col-sm-6">
                <label htmlFor="vin" className="form-label">VIN</label>
                <input
                  onChange={handleFormChange}
                  value={formData.vin}
                  placeholder="Vehicle Identification Number"
                  required
                  type="text"
                  name="vin"
                  id="vin"
                  className="form-control"
                />
              </div>
              <div className="col-sm-6">
                <label htmlFor="owner" className="form-label">Customer Name</label>
                <input
                  onChange={handleFormChange}
                  value={formData.owner}
                  placeholder="Customer name"
                  required
                  type="text"
                  name="owner"
                  id="owner"
                  className="form-control"
                />
              </div>
            </div>
            <div className="row g-3 mb-3">
              <div className="col-sm-6">
                <label htmlFor="date" className="form-label">Date</label>
                <input
                  onChange={handleFormChange}
                  value={formData.date}
                  required
                  type="date"
                  name="date"
                  id="date"
                  className="form-control"
                />
              </div>
              <div className="col-sm-6">
                <label htmlFor="time" className="form-label">Time</label>
                <input
                  onChange={handleFormChange}
                  value={formData.time}
                  required
                  type="time"
                  name="time"
                  id="time"
                  className="form-control"
                />
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="technician" className="form-label">Technician</label>
              <select
                onChange={handleFormChange}
                value={formData.technician}
                required
                name="technician"
                id="technician"
                className="form-select"
              >
                <option value="">Select a technician…</option>
                {tech.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.first_name} {t.last_name}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label htmlFor="reason" className="form-label">Reason for Service</label>
              <input
                onChange={handleFormChange}
                value={formData.reason}
                placeholder="e.g. Oil change, tire rotation…"
                required
                type="text"
                name="reason"
                id="reason"
                className="form-control"
              />
            </div>
            <button className="btn btn-cc-primary btn-cc-icon w-100">
              <i className="bi bi-calendar-check"></i>
              Book Appointment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AppointmentForm;
