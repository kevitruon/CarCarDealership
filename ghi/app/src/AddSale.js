import { useState, useEffect } from "react";

function AddSale() {
  const [addSuccess, setAddSuccess] = useState(false);
  const [autos, setAutos] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [salesPerson, setSalesPerson] = useState([]);
  const [formData, setFormData] = useState({
    automobile: 0,
    salesperson: 0,
    customer: 0,
    price: 0,
  });
  const [selectedAuto, setSelectedAuto] = useState();

  useEffect(() => {
    async function loadAll() {
      try {
        const [repsRes, customersRes, autosRes] = await Promise.all([
          fetch("http://localhost:8090/api/salespeople/"),
          fetch("http://localhost:8090/api/customers/"),
          fetch("http://localhost:8100/api/automobiles/"),
        ]);
        if (repsRes.ok) setSalesPerson((await repsRes.json()).salespeople);
        if (customersRes.ok) setCustomers((await customersRes.json()).customers);
        if (autosRes.ok) {
          const data = await autosRes.json();
          setAutos(data.autos.filter((a) => !a.sold));
        }
      } catch (error) {
        console.error("Error loading data:", error);
      }
    }
    loadAll();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "automobile") {
      const selected = autos.find((a) => a.id === parseInt(value));
      if (selected) setSelectedAuto({ vin: selected.vin, sold: true });
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8090/api/sales/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        if (selectedAuto) {
          await fetch(`http://localhost:8100/api/automobiles/${selectedAuto.vin}/`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sold: true }),
          });
        }
        setFormData({ automobile: 0, salesperson: 0, customer: 0, price: 0 });
        setAddSuccess(true);
        setTimeout(() => setAddSuccess(false), 3000);
      } else {
        console.error("Error adding sale");
      }
    } catch (error) {
      console.error("Error during sale addition:", error.message);
    }
  };

  return (
    <div className="container my-5 animate-in">
      <div className="cc-form-wrapper" style={{ maxWidth: 600 }}>
        {addSuccess && (
          <div className="alert alert-success d-flex align-items-center gap-2 mb-3" role="alert">
            <i className="bi bi-check-circle-fill"></i>
            Sale recorded successfully!
            <button type="button" className="btn-close ms-auto" onClick={() => setAddSuccess(false)}></button>
          </div>
        )}
        <div className="cc-form-card">
          <div className="d-flex align-items-center gap-2 mb-1">
            <i className="bi bi-currency-dollar text-success fs-4"></i>
            <h1 className="cc-form-title">Record a Sale</h1>
          </div>
          <div className="cc-form-divider"></div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Vehicle (VIN)</label>
              <select
                value={formData.automobile}
                onChange={handleChange}
                className="form-select"
                name="automobile"
                required
              >
                <option value="">Choose an available vehicle…</option>
                {autos.map(({ id, vin, color, year, model }) => (
                  <option value={id} key={id}>
                    {vin} — {year} {model.name} ({color})
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Salesperson</label>
              <select
                value={formData.salesperson}
                onChange={handleChange}
                className="form-select"
                name="salesperson"
                required
              >
                <option value="">Choose a salesperson…</option>
                {salesPerson.map(({ id, first_name, last_name, employee_id }) => (
                  <option value={id} key={id}>
                    {first_name} {last_name} ({employee_id})
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Customer</label>
              <select
                value={formData.customer}
                onChange={handleChange}
                className="form-select"
                name="customer"
                required
              >
                <option value="">Choose a customer…</option>
                {customers.map(({ id, first_name, last_name }) => (
                  <option value={id} key={id}>
                    {first_name} {last_name}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="form-label">Sale Price</label>
              <div className="input-group">
                <span className="input-group-text">$</span>
                <input
                  value={formData.price}
                  onChange={handleChange}
                  type="number"
                  className="form-control"
                  name="price"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>
            <button className="btn btn-cc-primary btn-cc-icon w-100" type="submit">
              <i className="bi bi-receipt"></i>
              Record Sale
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddSale;
