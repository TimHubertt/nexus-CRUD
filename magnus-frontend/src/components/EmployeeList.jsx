import { useEffect, useState } from "react";
import {
  getAllEmployees,
  deleteEmployee,
} from "../services/EmployeeService";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [filterCountry, setFilterCountry] = useState("");
  const [filterCity, setFilterCity] = useState("");


  const uniqueCountries = [...new Set(employees.map(emp => emp.country))];
  const uniqueCities = filterCountry
  ? [...new Set(employees
      .filter(emp => emp.country === filterCountry)
      .map(emp => emp.city)
    )]
  : [];

  // Pagination (your version)
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const res = await getAllEmployees();
      setEmployees(res.data);
    } catch (err) {
      toast.error("Failed to load employees");
    }
  };

  // Delete employee
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    try {
      await deleteEmployee(id);
      toast.success("Employee deleted!");
      loadEmployees();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  // --------------------------
  // SEARCH (name + mobile)
  // --------------------------
  const filteredEmployees = employees
  .filter(emp =>
    `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
    emp.mobile?.toString().includes(search)
  )
  .filter(emp =>
    filterCountry ? emp.country === filterCountry : true
  )
  .filter(emp =>
    filterCity ? emp.city === filterCity : true
  );


  // --------------------------
  // SORTING
  // --------------------------
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const sortedEmployees = [...filteredEmployees].sort((a, b) => {
    if (!sortField) return 0;

    let x = a[sortField] ?? "";
    let y = b[sortField] ?? "";

    x = x.toString().toLowerCase();
    y = y.toString().toLowerCase();

    if (sortOrder === "asc") return x > y ? 1 : -1;
    return x < y ? 1 : -1;
  });

  // --------------------------
  // PAGINATION (your original)
  // --------------------------
  const totalPages = Math.ceil(sortedEmployees.length / pageSize);

  const paginatedEmployees = sortedEmployees.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // Sorting arrows
  const sortIcon = (field) => {
    if (sortField !== field) return "↕";
    return sortOrder === "asc" ? "↑" : "↓";
  };

  return (
    <div className="container mt-4">
      <h3>Employee List</h3>

      {/* Search */}
      <div className="row mt-3 mb-3">
        <div className="col-md-4">
          <input
            type="text"
            placeholder="Search by name or mobile..."
            className="form-control"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {/* Country Filter */}
          <div className="col-md-4">
            <select
              className="form-select"
              value={filterCountry}
              onChange={(e) => {
                setFilterCountry(e.target.value);
                setFilterCity(""); // Reset city when country changes
              }}
            >
              <option value="">All Countries</option>
              {uniqueCountries.map((country, index) => (
                <option key={index} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>

          {/* City Filter */}
          <div className="col-md-4">
            <select
              className="form-select"
              value={filterCity}
              onChange={(e) => setFilterCity(e.target.value)}
              disabled={!filterCountry}
            >
              <option value="">All Cities</option>
              {uniqueCities.map((city, index) => (
                <option key={index} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

      </div>

      {/* Employee Table */}
      <table className="table table-bordered table-striped mt-3 shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>#ID</th>

            <th onClick={() => handleSort("firstName")} style={{ cursor: "pointer" }}>
              Name {sortIcon("firstName")}
            </th>

            <th onClick={() => handleSort("email")} style={{ cursor: "pointer" }}>
              Email {sortIcon("email")}
            </th>

            <th onClick={() => handleSort("mobile")} style={{ cursor: "pointer" }}>
              Mobile {sortIcon("mobile")}
            </th>

            <th onClick={() => handleSort("gender")} style={{ cursor: "pointer" }}>
              Gender {sortIcon("gender")}
            </th>

            <th onClick={() => handleSort("city")} style={{ cursor: "pointer" }}>
              City {sortIcon("city")}
            </th>

            <th>Skills</th>

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {paginatedEmployees.length === 0 ? (
            <tr>
              <td colSpan="8" className="text-center">
                No employees found
              </td>
            </tr>
          ) : (
            paginatedEmployees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.firstName} {emp.lastName}</td>
                <td>{emp.email}</td>
                <td>{emp.mobile}</td>
                <td>{emp.gender}</td>
                <td>{emp.city}</td>
                <td>{emp.skills}</td>

                <td>
                  <button className="btn btn-sm btn-warning me-2">
                    <Link
                      to={`/edit-employee/${emp.id}`}
                      style={{ color: "white", textDecoration: "none" }}
                    >
                      Edit
                    </Link>
                  </button>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination (your version EXACT same) */}
      <div className="d-flex justify-content-center mt-3">

        <button
          className="btn btn-secondary me-2"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
        >
          Previous
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            className={`btn mx-1 ${
              currentPage === index + 1
                ? "btn-primary"
                : "btn-outline-primary"
            }`}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}

        <button
          className="btn btn-secondary ms-2"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
        >
          Next
        </button>

      </div>
    </div>
  );
}

export default EmployeeList;
