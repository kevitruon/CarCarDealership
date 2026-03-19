import React, { useState, useEffect } from "react";

function ManufacturesList() {
  const [manufacturers, setManufacturers] = useState([]);
  const [search, setSearch] = useState("");

  const getData = async () => {
    const response = await fetch("http://localhost:8100/api/manufacturers/");
    if (response.ok) {
      const data = await response.json();
      setManufacturers(data.manufacturers);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filtered = manufacturers.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container my-5 animate-in">
      <div className="cc-card">
        <div className="card-header d-flex align-items-center justify-content-between">
          <div>
            <h1 className="cc-page-title">
              <i className="bi bi-building me-2 text-success"></i>
              Manufacturers
            </h1>
            <p className="cc-page-subtitle mt-1">{filtered.length} manufacturer{filtered.length !== 1 ? "s" : ""}</p>
          </div>
          <a href="/create-manufacture" className="btn btn-cc-primary btn-cc-icon d-none d-sm-flex">
            <i className="bi bi-plus-lg"></i>
            Add Manufacturer
          </a>
        </div>
        <div className="card-body">
          <div className="cc-toolbar">
            <div className="cc-search">
              <i className="bi bi-search"></i>
              <input
                type="text"
                className="form-control"
                placeholder="Search manufacturers…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="cc-empty">
              <i className="bi bi-building"></i>
              <p>No manufacturers found.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table cc-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((m, i) => (
                    <tr key={m.id}>
                      <td className="text-muted" style={{ width: 50 }}>{i + 1}</td>
                      <td className="fw-semibold">{m.name}</td>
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

export default ManufacturesList;
