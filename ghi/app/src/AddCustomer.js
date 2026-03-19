import { useState } from "react";

function AddCustomer() {
  const [customer, setCustomer] = useState({
    first_name: "",
    last_name: "",
    address: "",
    phone_number: "",
  });
  const [addSuccess, setAddSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8090/api/customers/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customer),
      });
      if (response.ok) {
        setCustomer({ first_name: "", last_name: "", address: "", phone_number: "" });
        setAddSuccess(true);
        setTimeout(() => setAddSuccess(false), 3000);
      } else {
        console.error("Error adding customer");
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
            Customer added successfully!
            <button type="button" className="btn-close ms-auto" onClick={() => setAddSuccess(false)}></button>
          </div>
        )}
        <div className="cc-form-card">
          <div className="d-flex align-items-center gap-2 mb-1">
            <i className="bi bi-person-plus text-success fs-4"></i>
            <h1 className="cc-form-title">Add Customer</h1>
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
                  value={customer.first_name}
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
                  value={customer.last_name}
                  onChange={handleChange}
                  placeholder="Smith"
                  required
                />
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="address" className="form-label">Address</label>
              <input
                type="text"
                className="form-control"
                id="address"
                name="address"
                value={customer.address}
                onChange={handleChange}
                placeholder="123 Main St, City, State"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="phone_number" className="form-label">Phone Number</label>
              <input
                type="tel"
                className="form-control"
                id="phone_number"
                name="phone_number"
                value={customer.phone_number}
                onChange={handleChange}
                placeholder="(555) 000-0000"
                required
              />
            </div>
            <button type="submit" className="btn btn-cc-primary btn-cc-icon w-100">
              <i className="bi bi-person-check"></i>
              Add Customer
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddCustomer;
