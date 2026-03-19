import { useState } from "react";

function AddSalesPerson() {
  const [salesRep, setSalesRep] = useState({ first_name: "", last_name: "", employee_id: "" });
  const [addSuccess, setAddSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSalesRep((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8090/api/salespeople/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(salesRep),
      });
      if (response.ok) {
        setSalesRep({ first_name: "", last_name: "", employee_id: "" });
        setAddSuccess(true);
        setTimeout(() => setAddSuccess(false), 3000);
      } else {
        console.error("Error adding salesperson");
      }
    } catch (error) {
      console.error("Error:", error.message);
    }
  };

  return (
    <div className="container my-5 animate-in">
      <div className="cc-form-wrapper">
        {addSuccess && (
          <div className="alert alert-success d-flex align-items-center gap-2 mb-3" role="alert">
            <i className="bi bi-check-circle-fill"></i>
            Salesperson added successfully!
            <button type="button" className="btn-close ms-auto" onClick={() => setAddSuccess(false)}></button>
          </div>
        )}
        <div className="cc-form-card">
          <div className="d-flex align-items-center gap-2 mb-1">
            <i className="bi bi-person-badge text-success fs-4"></i>
            <h1 className="cc-form-title">Add Salesperson</h1>
          </div>
          <div className="cc-form-divider"></div>

          <form onSubmit={handleSubmit}>
            <div className="row g-3 mb-3">
              <div className="col-6">
                <label htmlFor="first_name" className="form-label">First Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="first_name"
                  name="first_name"
                  value={salesRep.first_name}
                  onChange={handleChange}
                  placeholder="Jane"
                  required
                />
              </div>
              <div className="col-6">
                <label htmlFor="last_name" className="form-label">Last Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="last_name"
                  name="last_name"
                  value={salesRep.last_name}
                  onChange={handleChange}
                  placeholder="Smith"
                  required
                />
              </div>
            </div>
            <div className="mb-4">
              <label htmlFor="employee_id" className="form-label">Employee ID</label>
              <input
                type="text"
                className="form-control"
                id="employee_id"
                name="employee_id"
                value={salesRep.employee_id}
                onChange={handleChange}
                placeholder="e.g. EMP-001"
                required
              />
            </div>
            <button type="submit" className="btn btn-cc-primary btn-cc-icon w-100">
              <i className="bi bi-person-plus"></i>
              Add Salesperson
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddSalesPerson;
