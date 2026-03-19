import { useState, useEffect } from "react";

function ListCustomer() {
  const [customers, setCustomers] = useState([]);
  const [deletionSuccess, setDeletionSuccess] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadCustomers() {
      try {
        const response = await fetch("http://localhost:8090/api/customers/");
        if (response.ok) {
          const data = await response.json();
          setCustomers(data.customers);
        } else {
          console.error(response);
        }
      } catch (error) {
        console.error("Error loading customers:", error);
      }
    }
    loadCustomers();
  }, []);

  const handleDelete = async (customer_id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this customer?");
    if (!confirmDelete) return;

    try {
      const deleteResponse = await fetch(`http://localhost:8090/api/customers/${customer_id}/`, {
        method: "DELETE",
        headers: { "Content-type": "application/json" },
      });
      if (deleteResponse.ok) {
        setCustomers((prev) => prev.filter((c) => c.id !== customer_id));
        setDeletionSuccess(true);
        setTimeout(() => setDeletionSuccess(false), 3000);
      } else {
        console.error(`Error deleting customer ${customer_id}:`, await deleteResponse.text());
      }
    } catch (error) {
      console.error("Error during customer deletion:", error.message);
    }
  };

  const filtered = customers.filter((c) =>
    `${c.first_name} ${c.last_name} ${c.phone_number} ${c.address}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container my-5 animate-in">
      {deletionSuccess && (
        <div className="alert alert-success d-flex align-items-center gap-2 mb-3" role="alert">
          <i className="bi bi-check-circle-fill"></i>
          Customer successfully deleted.
          <button type="button" className="btn-close ms-auto" onClick={() => setDeletionSuccess(false)}></button>
        </div>
      )}

      <div className="cc-card">
        <div className="card-header d-flex align-items-center justify-content-between">
          <div>
            <h1 className="cc-page-title">
              <i className="bi bi-people me-2 text-success"></i>
              Customers
            </h1>
            <p className="cc-page-subtitle mt-1">{filtered.length} customer{filtered.length !== 1 ? "s" : ""}</p>
          </div>
          <a href="/add-customer" className="btn btn-cc-primary btn-cc-icon d-none d-sm-flex">
            <i className="bi bi-person-plus"></i>
            Add Customer
          </a>
        </div>
        <div className="card-body">
          <div className="cc-toolbar">
            <div className="cc-search">
              <i className="bi bi-search"></i>
              <input
                type="text"
                className="form-control"
                placeholder="Search by name, phone, address…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="cc-empty">
              <i className="bi bi-people"></i>
              <p>No customers found.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table cc-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((customer) => (
                    <tr key={customer.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: "50%",
                              background: "#dbeafe",
                              color: "#2563eb",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontWeight: 700,
                              fontSize: "0.8rem",
                              flexShrink: 0,
                            }}
                          >
                            {customer.first_name[0]}{customer.last_name[0]}
                          </div>
                          <span className="fw-semibold">
                            {customer.first_name} {customer.last_name}
                          </span>
                        </div>
                      </td>
                      <td>
                        <a href={`tel:${customer.phone_number}`} className="text-decoration-none text-body">
                          {customer.phone_number}
                        </a>
                      </td>
                      <td className="text-muted" style={{ fontSize: "0.9rem" }}>{customer.address}</td>
                      <td className="text-end">
                        <button
                          className="btn btn-sm btn-outline-danger btn-cc-icon"
                          onClick={() => handleDelete(customer.id)}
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

export default ListCustomer;
