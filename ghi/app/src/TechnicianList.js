import React, { useState, useEffect } from "react";

function TechnicianList() {
  const [techs, setTechs] = useState([]);
  const [search, setSearch] = useState("");

  const getData = async () => {
    const response = await fetch("http://localhost:8080/api/technicians/");
    if (response.ok) {
      const data = await response.json();
      setTechs(data.technician);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filtered = techs.filter((t) =>
    `${t.first_name} ${t.last_name} ${t.employee_id}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container my-5 animate-in">
      <div className="cc-card">
        <div className="card-header d-flex align-items-center justify-content-between">
          <div>
            <h1 className="cc-page-title">
              <i className="bi bi-person-gear me-2 text-success"></i>
              Technicians
            </h1>
            <p className="cc-page-subtitle mt-1">{filtered.length} technician{filtered.length !== 1 ? "s" : ""}</p>
          </div>
          <a href="/add-technician" className="btn btn-cc-primary btn-cc-icon d-none d-sm-flex">
            <i className="bi bi-person-plus"></i>
            Add Technician
          </a>
        </div>
        <div className="card-body">
          <div className="cc-toolbar">
            <div className="cc-search">
              <i className="bi bi-search"></i>
              <input
                type="text"
                className="form-control"
                placeholder="Search by name or employee ID…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="cc-empty">
              <i className="bi bi-person-gear"></i>
              <p>No technicians found.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table cc-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Employee ID</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((tech) => (
                    <tr key={tech.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: "50%",
                              background: "#fef3c7",
                              color: "#d97706",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontWeight: 700,
                              fontSize: "0.8rem",
                              flexShrink: 0,
                            }}
                          >
                            {tech.first_name[0]}{tech.last_name[0]}
                          </div>
                          <span className="fw-semibold">
                            {tech.first_name} {tech.last_name}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className="cc-badge cc-badge-warning">{tech.employee_id}</span>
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

export default TechnicianList;
