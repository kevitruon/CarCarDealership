import { NavLink } from "react-router-dom";

function Nav() {
  return (
    <nav className="navbar navbar-expand-lg navbar-carcar">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          <span className="brand-icon">🚗</span>
          CarCar
        </NavLink>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMain"
          aria-controls="navbarMain"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMain">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-1">

            {/* Inventory Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="bi bi-car-front me-1"></i>
                Inventory
              </a>
              <ul className="dropdown-menu">
                <li><span className="dropdown-header">Manufacturers</span></li>
                <li>
                  <NavLink className="dropdown-item" to="/manufactures">
                    <i className="bi bi-list-ul"></i>
                    View Manufacturers
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/create-manufacture">
                    <i className="bi bi-plus-circle"></i>
                    Add Manufacturer
                  </NavLink>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li><span className="dropdown-header">Models</span></li>
                <li>
                  <NavLink className="dropdown-item" to="/models">
                    <i className="bi bi-list-ul"></i>
                    View Models
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/create-models">
                    <i className="bi bi-plus-circle"></i>
                    Add Model
                  </NavLink>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li><span className="dropdown-header">Automobiles</span></li>
                <li>
                  <NavLink className="dropdown-item" to="/automobiles">
                    <i className="bi bi-list-ul"></i>
                    View Automobiles
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/create-auto">
                    <i className="bi bi-plus-circle"></i>
                    Add Automobile
                  </NavLink>
                </li>
              </ul>
            </li>

            {/* Sales Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="bi bi-currency-dollar me-1"></i>
                Sales
              </a>
              <ul className="dropdown-menu">
                <li><span className="dropdown-header">Salespeople</span></li>
                <li>
                  <NavLink className="dropdown-item" to="/salespeople">
                    <i className="bi bi-people"></i>
                    View Salespeople
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/add-salesperson">
                    <i className="bi bi-person-plus"></i>
                    Add Salesperson
                  </NavLink>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li><span className="dropdown-header">Customers</span></li>
                <li>
                  <NavLink className="dropdown-item" to="/customer">
                    <i className="bi bi-people"></i>
                    View Customers
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/add-customer">
                    <i className="bi bi-person-plus"></i>
                    Add Customer
                  </NavLink>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li><span className="dropdown-header">Sales</span></li>
                <li>
                  <NavLink className="dropdown-item" to="/sale">
                    <i className="bi bi-receipt"></i>
                    View Sales
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/add-sale">
                    <i className="bi bi-plus-circle"></i>
                    New Sale
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/sales-history">
                    <i className="bi bi-clock-history"></i>
                    Sales History
                  </NavLink>
                </li>
              </ul>
            </li>

            {/* Service Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="bi bi-tools me-1"></i>
                Service
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><span className="dropdown-header">Technicians</span></li>
                <li>
                  <NavLink className="dropdown-item" to="/technicians">
                    <i className="bi bi-person-gear"></i>
                    View Technicians
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/add-technician">
                    <i className="bi bi-person-plus"></i>
                    Add Technician
                  </NavLink>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li><span className="dropdown-header">Appointments</span></li>
                <li>
                  <NavLink className="dropdown-item" to="/service-appointment">
                    <i className="bi bi-calendar-check"></i>
                    View Appointments
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/create-service-appointment">
                    <i className="bi bi-plus-circle"></i>
                    New Appointment
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/service-history">
                    <i className="bi bi-clock-history"></i>
                    Service History
                  </NavLink>
                </li>
              </ul>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
