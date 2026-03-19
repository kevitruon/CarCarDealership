import { useState, useEffect } from "react";

function ListSalesPeople() {
  const [salesPeople, setSalesPeople] = useState([]);
  const [deletionSuccess, setDeletionSuccess] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadSalesReps() {
      try {
        const response = await fetch("http://localhost:8090/api/salespeople/");
        if (response.ok) {
          const data = await response.json();
          setSalesPeople(data.salespeople);
        } else {
          console.error(response);
        }
      } catch (error) {
        console.error("Error loading sales rep:", error);
      }
    }
    loadSalesReps();
  }, []);

  const handleDelete = async (rep_id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this salesperson?");
    if (!confirmDelete) return;

    try {
      const deleteResponse = await fetch(`http://localhost:8090/api/salespeople/${rep_id}/`, {
        method: "DELETE",
        headers: { "Content-type": "application/json" },
      });
      if (deleteResponse.ok) {
        setSalesPeople((prev) => prev.filter((p) => p.id !== rep_id));
        setDeletionSuccess(true);
        setTimeout(() => setDeletionSuccess(false), 3000);
      } else {
        console.error(`Error deleting sales rep ${rep_id}:`, await deleteResponse.text());
      }
    } catch (error) {
      console.error("Error during deletion:", error.message);
    }
  };

  const filtered = salesPeople.filter((p) =>
    `${p.first_name} ${p.last_name} ${p.employee_id}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container my-5 animate-in">
      {deletionSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 mb-3" role="alert">
          <i className="bi bi-check-circle-fill"></i>
          Salesperson successfully deleted.
          <button
            type="button"
            className="btn-close ms-auto"
            onClick={() => setDeletionSuccess(false)}
          ></button>
        </div>
      )}

      <div className="cc-card">
        <div className="card-header d-flex align-items-center justify-content-between">
          <div>
            <h1 className="cc-page-title">
              <i className="bi bi-people me-2 text-success"></i>
              Salespeople
            </h1>
            <p className="cc-page-subtitle mt-1">{filtered.length} representative{filtered.length !== 1 ? "s" : ""}</p>
          </div>
          <a href="/add-salesperson" className="btn btn-cc-primary btn-cc-icon d-none d-sm-flex">
            <i className="bi bi-person-plus"></i>
            Add Salesperson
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
              <i className="bi bi-people"></i>
              <p>No salespeople found.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table cc-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Employee ID</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((person) => (
                    <tr key={person.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: "50%",
                              background: "var(--cc-green-light)",
                              color: "var(--cc-green)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontWeight: 700,
                              fontSize: "0.8rem",
                              flexShrink: 0,
                            }}
                          >
                            {person.first_name[0]}{person.last_name[0]}
                          </div>
                          <span className="fw-semibold">
                            {person.first_name} {person.last_name}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className="cc-badge cc-badge-info">{person.employee_id}</span>
                      </td>
                      <td className="text-end">
                        <button
                          className="btn btn-sm btn-outline-danger btn-cc-icon"
                          onClick={() => handleDelete(person.id)}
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

export default ListSalesPeople;
