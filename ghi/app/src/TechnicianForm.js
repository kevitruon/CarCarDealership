import React, { useState } from "react";

function TechnicianForm() {
  const [formData, setFormData] = useState({ first_name: "", last_name: "", employee_id: "" });
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const response = await fetch("http://localhost:8080/api/technicians/", {
      method: "POST",
      body: JSON.stringify(formData),
      headers: { "Content-Type": "application/json" },
    });
    if (response.ok) {
      setFormData({ first_name: "", last_name: "", employee_id: "" });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } else {
      console.error("Error:", response.status, response.statusText);
    }
  };

  const handleFormChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  return (
    <div className="container my-5 animate-in">
      <div className="cc-form-wrapper">
        {success && (
          <div className="alert alert-success d-flex align-items-center gap-2 mb-3" role="alert">
            <i className="bi bi-check-circle-fill"></i>
            Technician added successfully!
            <button type="button" className="btn-close ms-auto" onClick={() => setSuccess(false)}></button>
          </div>
        )}
        <div className="cc-form-card">
          <div className="d-flex align-items-center gap-2 mb-1">
            <i className="bi bi-person-gear text-success fs-4"></i>
            <h1 className="cc-form-title">Add Technician</h1>
          </div>
          <div className="cc-form-divider"></div>

          <form onSubmit={handleSubmit}>
            <div className="row g-3 mb-3">
              <div className="col-6">
                <label htmlFor="first_name" className="form-label">First Name</label>
                <input
                  onChange={handleFormChange}
                  value={formData.first_name}
                  placeholder="Jane"
                  required
                  type="text"
                  name="first_name"
                  id="first_name"
                  className="form-control"
                />
              </div>
              <div className="col-6">
                <label htmlFor="last_name" className="form-label">Last Name</label>
                <input
                  onChange={handleFormChange}
                  value={formData.last_name}
                  placeholder="Smith"
                  required
                  type="text"
                  name="last_name"
                  id="last_name"
                  className="form-control"
                />
              </div>
            </div>
            <div className="mb-4">
              <label htmlFor="employee_id" className="form-label">Employee ID</label>
              <input
                onChange={handleFormChange}
                value={formData.employee_id}
                placeholder="e.g. TECH-001"
                required
                type="text"
                name="employee_id"
                id="employee_id"
                className="form-control"
              />
            </div>
            <button className="btn btn-cc-primary btn-cc-icon w-100">
              <i className="bi bi-person-plus"></i>
              Add Technician
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default TechnicianForm;
