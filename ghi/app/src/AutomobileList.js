import React, { useState, useEffect } from "react";

function AutomobileList() {
  const [autos, setAutos] = useState([]);
  const [search, setSearch] = useState("");

  const getData = async () => {
    const response = await fetch("http://localhost:8100/api/automobiles/");
    if (response.ok) {
      const data = await response.json();
      setAutos(data.autos);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filtered = autos.filter((a) =>
    [a.vin, a.color, String(a.year), a.model.name, a.model.manufacturer.name]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container my-5 animate-in">
      <div className="cc-card">
        <div className="card-header d-flex align-items-center justify-content-between">
          <div>
            <h1 className="cc-page-title">
              <i className="bi bi-car-front me-2 text-success"></i>
              Automobiles
            </h1>
            <p className="cc-page-subtitle mt-1">{filtered.length} vehicle{filtered.length !== 1 ? "s" : ""} found</p>
          </div>
          <a href="/create-auto" className="btn btn-cc-primary btn-cc-icon d-none d-sm-flex">
            <i className="bi bi-plus-lg"></i>
            Add Vehicle
          </a>
        </div>
        <div className="card-body">
          <div className="cc-toolbar">
            <div className="cc-search">
              <i className="bi bi-search"></i>
              <input
                type="text"
                className="form-control"
                placeholder="Search by VIN, color, model…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="cc-empty">
              <i className="bi bi-car-front"></i>
              <p>No automobiles found.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table cc-table">
                <thead>
                  <tr>
                    <th>VIN</th>
                    <th>Color</th>
                    <th>Year</th>
                    <th>Model</th>
                    <th>Manufacturer</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((auto) => (
                    <tr key={auto.id}>
                      <td>
                        <span className="font-monospace fw-semibold" style={{ fontSize: "0.85rem" }}>
                          {auto.vin}
                        </span>
                      </td>
                      <td>
                        <span className="d-flex align-items-center gap-2">
                          <span
                            style={{
                              width: 12,
                              height: 12,
                              borderRadius: "50%",
                              background: auto.color.toLowerCase(),
                              border: "1px solid #e2e8f0",
                              flexShrink: 0,
                            }}
                          ></span>
                          {auto.color}
                        </span>
                      </td>
                      <td>{auto.year}</td>
                      <td>{auto.model.name}</td>
                      <td>{auto.model.manufacturer.name}</td>
                      <td>
                        {auto.sold ? (
                          <span className="cc-badge cc-badge-danger">
                            <i className="bi bi-x-circle-fill"></i>
                            Sold
                          </span>
                        ) : (
                          <span className="cc-badge cc-badge-success">
                            <i className="bi bi-check-circle-fill"></i>
                            Available
                          </span>
                        )}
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

export default AutomobileList;
