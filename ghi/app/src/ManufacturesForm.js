import React, { useState } from "react";

function ManufacturesForm() {
  const [formData, setFormData] = useState({ name: "" });
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const response = await fetch("http://localhost:8100/api/manufacturers/", {
      method: "POST",
      body: JSON.stringify(formData),
      headers: { "Content-Type": "application/json" },
    });
    if (response.ok) {
      setFormData({ name: "" });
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
            Manufacturer added successfully!
            <button type="button" className="btn-close ms-auto" onClick={() => setSuccess(false)}></button>
          </div>
        )}
        <div className="cc-form-card">
          <div className="d-flex align-items-center gap-2 mb-1">
            <i className="bi bi-building text-success fs-4"></i>
            <h1 className="cc-form-title">Add Manufacturer</h1>
          </div>
          <div className="cc-form-divider"></div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Manufacturer Name</label>
              <input
                onChange={handleFormChange}
                value={formData.name}
                placeholder="e.g. Toyota, Ford, BMW…"
                required
                type="text"
                name="name"
                id="name"
                className="form-control"
              />
            </div>
            <button className="btn btn-cc-primary btn-cc-icon w-100">
              <i className="bi bi-plus-circle"></i>
              Add Manufacturer
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ManufacturesForm;
