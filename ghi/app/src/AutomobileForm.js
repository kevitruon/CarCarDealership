import React, { useState, useEffect } from "react";

function AutomobileForm() {
  const [models, setModels] = useState([]);
  const [formData, setFormData] = useState({ vin: "", color: "", year: "", model_id: "" });
  const [success, setSuccess] = useState(false);

  const getData = async () => {
    const response = await fetch("http://localhost:8100/api/models/");
    if (response.ok) {
      const data = await response.json();
      setModels(data.models);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const response = await fetch("http://localhost:8100/api/automobiles/", {
      method: "POST",
      body: JSON.stringify(formData),
      headers: { "Content-Type": "application/json" },
    });
    if (response.ok) {
      setFormData({ vin: "", color: "", year: "", model_id: "" });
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
            Vehicle added to inventory!
            <button type="button" className="btn-close ms-auto" onClick={() => setSuccess(false)}></button>
          </div>
        )}
        <div className="cc-form-card">
          <div className="d-flex align-items-center gap-2 mb-1">
            <i className="bi bi-car-front text-success fs-4"></i>
            <h1 className="cc-form-title">Add Vehicle to Inventory</h1>
          </div>
          <div className="cc-form-divider"></div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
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
            <div className="row g-3 mb-3">
              <div className="col-sm-6">
                <label htmlFor="color" className="form-label">Color</label>
                <input
                  onChange={handleFormChange}
                  value={formData.color}
                  placeholder="e.g. Red, Silver…"
                  required
                  type="text"
                  name="color"
                  id="color"
                  className="form-control"
                />
              </div>
              <div className="col-sm-6">
                <label htmlFor="year" className="form-label">Year</label>
                <input
                  onChange={handleFormChange}
                  value={formData.year}
                  placeholder={new Date().getFullYear()}
                  required
                  type="number"
                  name="year"
                  id="year"
                  min="1900"
                  max={new Date().getFullYear() + 2}
                  className="form-control"
                />
              </div>
            </div>
            <div className="mb-4">
              <label htmlFor="model_id" className="form-label">Model</label>
              <select
                onChange={handleFormChange}
                value={formData.model_id}
                required
                name="model_id"
                id="model_id"
                className="form-select"
              >
                <option value="">Choose a model…</option>
                {models.map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.manufacturer.name} {model.name}
                  </option>
                ))}
              </select>
            </div>
            <button className="btn btn-cc-primary btn-cc-icon w-100">
              <i className="bi bi-plus-circle"></i>
              Add to Inventory
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AutomobileForm;
