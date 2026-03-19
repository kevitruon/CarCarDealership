import { useState, useEffect } from "react";

function ListModels() {
  const [models, setModels] = useState([]);
  const [deletionSuccess, setDeletionSuccess] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadModels() {
      try {
        const response = await fetch("http://localhost:8100/api/models/");
        if (response.ok) {
          const data = await response.json();
          setModels(data.models);
        } else {
          console.error(response);
        }
      } catch (error) {
        console.error("Error loading models:", error);
      }
    }
    loadModels();
  }, []);

  const handleDelete = async (model_id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this model?");
    if (!confirmDelete) return;

    try {
      const deleteResponse = await fetch(`http://localhost:8100/api/models/${model_id}/`, {
        method: "DELETE",
        headers: { "Content-type": "application/json" },
      });
      if (deleteResponse.ok) {
        setModels((prev) => prev.filter((m) => m.id !== model_id));
        setDeletionSuccess(true);
        setTimeout(() => setDeletionSuccess(false), 3000);
      } else {
        console.error(`Error deleting model ${model_id}:`, await deleteResponse.text());
      }
    } catch (error) {
      console.error("Error during model deletion:", error.message);
    }
  };

  const filtered = models.filter((m) =>
    `${m.name} ${m.manufacturer.name}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container my-5 animate-in">
      {deletionSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 mb-3" role="alert">
          <i className="bi bi-check-circle-fill"></i>
          Model successfully deleted.
          <button type="button" className="btn-close ms-auto" onClick={() => setDeletionSuccess(false)}></button>
        </div>
      )}

      <div className="cc-card">
        <div className="card-header d-flex align-items-center justify-content-between">
          <div>
            <h1 className="cc-page-title">
              <i className="bi bi-collection me-2 text-success"></i>
              Vehicle Models
            </h1>
            <p className="cc-page-subtitle mt-1">{filtered.length} model{filtered.length !== 1 ? "s" : ""}</p>
          </div>
          <a href="/create-models" className="btn btn-cc-primary btn-cc-icon d-none d-sm-flex">
            <i className="bi bi-plus-lg"></i>
            Add Model
          </a>
        </div>
        <div className="card-body">
          <div className="cc-toolbar">
            <div className="cc-search">
              <i className="bi bi-search"></i>
              <input
                type="text"
                className="form-control"
                placeholder="Search by name or manufacturer…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="cc-empty">
              <i className="bi bi-collection"></i>
              <p>No models found.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table cc-table">
                <thead>
                  <tr>
                    <th>Photo</th>
                    <th>Model Name</th>
                    <th>Manufacturer</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((model) => (
                    <tr key={model.id}>
                      <td style={{ width: 90 }}>
                        <img
                          src={model.picture_url}
                          alt={model.name}
                          style={{
                            width: 72,
                            height: 50,
                            objectFit: "cover",
                            borderRadius: 6,
                            border: "1px solid var(--cc-border)",
                          }}
                          onError={(e) => { e.target.style.display = "none"; }}
                        />
                      </td>
                      <td className="fw-semibold">{model.name}</td>
                      <td>
                        <span className="cc-badge cc-badge-secondary">{model.manufacturer.name}</span>
                      </td>
                      <td className="text-end">
                        <button
                          className="btn btn-sm btn-outline-danger btn-cc-icon"
                          onClick={() => handleDelete(model.id)}
                        >
                          <i className="bi bi-trash"></i>
                          Delete
                        </button>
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

export default ListModels;
