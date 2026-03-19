import React, { useState, useEffect } from "react";

function SalespersonHistory() {
  const [salespeople, setSalespeople] = useState([]);
  const [selectedSalesperson, setSelectedSalesperson] = useState("");
  const [salesHistory, setSalesHistory] = useState([]);

  useEffect(() => {
    async function fetchSalespeople() {
      try {
        const response = await fetch("http://localhost:8090/api/salespeople/");
        if (response.ok) {
          const data = await response.json();
          setSalespeople(data.salespeople);
        } else {
          console.error(response);
        }
      } catch (error) {
        console.error("Error fetching salespeople:", error);
      }
    }
    fetchSalespeople();
  }, []);

  useEffect(() => {
    async function fetchSalesHistory() {
      if (!selectedSalesperson) return;
      try {
        const response = await fetch("http://localhost:8090/api/sales/");
        if (response.ok) {
          const data = await response.json();
          setSalesHistory(
            data.sales.filter((s) => s.salesperson.id === parseInt(selectedSalesperson))
          );
        }
      } catch (error) {
        console.error("Error fetching sales history:", error);
      }
    }
    fetchSalesHistory();
  }, [selectedSalesperson]);

  const totalRevenue = salesHistory.reduce((sum, s) => sum + parseFloat(s.price || 0), 0);

  const selectedPerson = salespeople.find((p) => p.id === parseInt(selectedSalesperson));

  return (
    <div className="container my-5 animate-in">
      <div className="cc-card">
        <div className="card-header">
          <h1 className="cc-page-title">
            <i className="bi bi-clock-history me-2 text-success"></i>
            Sales History
          </h1>
          <p className="cc-page-subtitle mt-1">Filter by salesperson to view their complete history</p>
        </div>
        <div className="card-body">
          <div className="mb-4" style={{ maxWidth: 360 }}>
            <label className="form-label fw-semibold">Select Salesperson</label>
            <select
              className="form-select"
              value={selectedSalesperson}
              onChange={(e) => setSelectedSalesperson(e.target.value)}
            >
              <option value="">— Choose a salesperson —</option>
              {salespeople.map((sp) => (
                <option key={sp.id} value={sp.id}>
                  {sp.first_name} {sp.last_name} ({sp.employee_id})
                </option>
              ))}
            </select>
          </div>

          {selectedSalesperson && selectedPerson && (
            <div className="d-flex align-items-center gap-3 mb-4 p-3 rounded-3" style={{ background: "var(--cc-green-light)" }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "var(--cc-green)",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "1rem",
                  flexShrink: 0,
                }}
              >
                {selectedPerson.first_name[0]}{selectedPerson.last_name[0]}
              </div>
              <div>
                <div className="fw-bold" style={{ color: "var(--cc-green-dark)" }}>
                  {selectedPerson.first_name} {selectedPerson.last_name}
                </div>
                <div style={{ fontSize: "0.85rem", color: "var(--cc-text-muted)" }}>
                  {salesHistory.length} sale{salesHistory.length !== 1 ? "s" : ""} &middot; Total: ${totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </div>
              </div>
            </div>
          )}

          {!selectedSalesperson ? (
            <div className="cc-empty">
              <i className="bi bi-person-lines-fill"></i>
              <p>Select a salesperson above to view their sales history.</p>
            </div>
          ) : salesHistory.length === 0 ? (
            <div className="cc-empty">
              <i className="bi bi-receipt"></i>
              <p>No sales found for this salesperson.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table cc-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>VIN</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {salesHistory.map((sale) => (
                    <tr key={sale.id}>
                      <td className="fw-semibold">
                        {sale.customer.first_name} {sale.customer.last_name}
                      </td>
                      <td>
                        <span className="font-monospace" style={{ fontSize: "0.85rem" }}>
                          {sale.automobile.vin}
                        </span>
                      </td>
                      <td className="fw-semibold text-success">
                        ${parseFloat(sale.price).toLocaleString("en-US", { minimumFractionDigits: 2 })}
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

export default SalespersonHistory;
