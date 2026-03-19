import { useState, useEffect } from "react";

function AddModel() {
  const [model, setModel] = useState({ name: "", picture_url: "", manufacturer_id: "" });
  const [manufacturers, setManufacturers] = useState([]);
  const [addSuccess, setAddSuccess] = useState(false);

  useEffect(() => {
    async function loadManufacturers() {
      try {
        const response = await fetch("http://localhost:8100/api/manufacturers/");
        if (response.ok) {
          const data = await response.json();
          setManufacturers(data.manufacturers);
        }
      } catch (error) {
        console.error("Error loading manufacturers:", error);
      }
    }
    loadManufacturers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setModel((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8100/api/models/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(model),
      });
      if (response.ok) {
        setModel({ name: "", picture_url: "", manufacturer_id: "" });
        setAddSuccess(true);
        setTimeout(() => setAddSuccess(false), 3000);
      } else {
        console.error("Error adding model");
      }
    } catch (error) {
      console.error("Error during model addition:", error.message);
    }
  };

  return (
    <div className="container my-5 animate-in">
      <div className="cc-form-wrapper">
        {addSuccess && (
          <div className="alert alert-success d-flex align-items-center gap-2 mb-3" role="alert">
            <i className="bi bi-check-circle-fill"></i>
            Model added successfully!
            <button type="button" className="btn-close ms-auto" onClick={() => setAddSuccess(false)}></button>
          </div>
        )}
        <div className="cc-form-card">
          <div className="d-flex align-items-center gap-2 mb-1">
            <i className="bi bi-collection text-success fs-4"></i>
            <h1 className="cc-form-title">Add Vehicle Model</h1>
          </div>
          <div className="cc-form-divider"></div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Model Name</label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                value={model.name}
                onChange={handleChange}
                placeholder="e.g. Camry, F-150, Civic…"
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="picture_url" className="form-label">Picture URL</label>
              <input
                type="text"
                className="form-control"
                id="picture_url"
                name="picture_url"
                value={model.picture_url}
                onChange={handleChange}
                placeholder="https://…"
                required
              />
            </div>
            {model.picture_url && (
              <div className="mb-3">
                <label className="form-label">Preview</label>
                <div
                  style={{
                    border: "1.5px solid var(--cc-border)",
                    borderRadius: "var(--cc-radius-sm)",
                    overflow: "hidden",
                    maxHeight: 180,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "var(--cc-bg)",
                  }}
                >
                  <img
                    src={model.picture_url}
                    alt="Model Preview"
                    style={{ maxHeight: 180, maxWidth: "100%", objectFit: "contain" }}
                    onError={(e) => { e.target.style.display = "none"; }}
                  />
                </div>
              </div>
            )}
            <div className="mb-4">
              <label htmlFor="manufacturer_id" className="form-label">Manufacturer</label>
              <select
                value={model.manufacturer_id}
                onChange={handleChange}
                className="form-select"
                name="manufacturer_id"
                required
              >
                <option value="">Choose a manufacturer…</option>
                {manufacturers.map(({ id, name }) => (
                  <option value={id} key={id}>{name}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-cc-primary btn-cc-icon w-100">
              <i className="bi bi-plus-circle"></i>
              Add Model
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddModel;
