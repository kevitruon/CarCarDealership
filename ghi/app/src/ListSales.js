import { useState, useEffect } from "react";

function ListSales() {
  const [sales, setSales] = useState([]);
  const [deletionSuccess, setDeletionSuccess] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadSales() {
      try {
        const response = await fetch("http://localhost:8090/api/sales/");
        if (response.ok) {
          const data = await response.json();
          setSales(data.sales);
        } else {
          console.error(response);
        }
      } catch (error) {
        console.error("Error loading sales:", error);
      }
    }
    loadSales();
  }, []);

  const handleDelete = async (sale_id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this sale?");
    if (!confirmDelete) return;

    const deleteUrl = `http://localhost:8090/api/sales/${sale_id}/`;
    try {
      const deleteResponse = await fetch(deleteUrl, {
        method: "DELETE",
        headers: { "Content-type": "application/json" },
      });
      if (deleteResponse.ok) {
        setSales((prev) => prev.filter((s) => s.id !== sale_id));
        setDeletionSuccess(true);
        setTimeout(() => setDeletionSuccess(false), 3000);
      } else {
        console.error(`Error deleting sale ${sale_id}:`, await deleteResponse.text());
      }
    } catch (error) {
      console.error("Error during sale deletion:", error.message);
    }
  };

  const filtered = sales.filter((s) =>
    [
      s.automobile.vin,
      s.salesperson.first_name,
      s.salesperson.last_name,
      s.customer.first_name,
      s.customer.last_name,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalRevenue = filtered.reduce((sum, s) => sum + parseFloat(s.price || 0), 0);

  return (
    <div className="container my-5 animate-in">
      {deletionSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 mb-3" role="alert">
          <i className="bi bi-check-circle-fill"></i>
          Sale successfully deleted.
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
              <i className="bi bi-receipt me-2 text-success"></i>
              Sales
            </h1>
            <p className="cc-page-subtitle mt-1">
              {filtered.length} sale{filtered.length !== 1 ? "s" : ""} &middot; Total:{" "}
              <strong className="text-success">
                ${totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </strong>
            </p>
          </div>
          <a href="/add-sale" className="btn btn-cc-primary btn-cc-icon d-none d-sm-flex">
            <i className="bi bi-plus-lg"></i>
            New Sale
          </a>
        </div>
        <div className="card-body">
          <div className="cc-toolbar">
            <div className="cc-search">
              <i className="bi bi-search"></i>
              <input
                type="text"
                className="form-control"
                placeholder="Search by salesperson, customer, VIN…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="cc-empty">
              <i className="bi bi-receipt"></i>
              <p>No sales found.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table cc-table">
                <thead>
                  <tr>
                    <th>Salesperson</th>
                    <th>Employee ID</th>
                    <th>Customer</th>
                    <th>VIN</th>
                    <th>Price</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((sale) => (
                    <tr key={sale.id}>
                      <td className="fw-semibold">
                        {sale.salesperson.first_name} {sale.salesperson.last_name}
                      </td>
                      <td>
                        <span className="cc-badge cc-badge-info">{sale.salesperson.employee_id}</span>
                      </td>
                      <td>{sale.customer.first_name} {sale.customer.last_name}</td>
                      <td>
                        <span className="font-monospace" style={{ fontSize: "0.85rem" }}>
                          {sale.automobile.vin}
                        </span>
                      </td>
                      <td className="fw-semibold text-success">
                        ${parseFloat(sale.price).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="text-end">
                        <button
                          className="btn btn-sm btn-outline-danger btn-cc-icon"
                          onClick={() => handleDelete(sale.id)}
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

export default ListSales;
