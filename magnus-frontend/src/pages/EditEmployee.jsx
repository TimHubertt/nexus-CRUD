// src/pages/EditEmployee.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { getEmployeeById, updateEmployee } from "../services/EmployeeService";
import { toast } from "react-toastify";

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await getEmployeeById(id);
        const emp = res.data;

        // Map and KEEP id (important)
        const mapped = {
          id: emp.id,
          firstName: emp.firstName ?? "",
          lastName: emp.lastName ?? "",
          email: emp.email ?? "",
          mobile: emp.mobile ?? "",
          mobileRest: emp.mobile ?? "",
          dob: emp.dob ?? "",
          gender: emp.gender ?? "",
          address: emp.address ?? "",
          country: emp.country ?? "",
          city: emp.city ?? "",
          otherCity: "", // will be set in form if needed
          skills: emp.skills ? emp.skills.split(",").map(s => s.trim()) : []
        };

        setEmployee(mapped);
      } catch (err) {
        toast.error("Failed to load employee");
      }
    }
    fetchData();
  }, [id]);

  const handleUpdate = async (data) => {
    try {
      // data already contains id because EmployeeForm includes it
      await updateEmployee(id, data);
      toast.success("Employee updated");
      navigate("/employee-list");
    } catch (err) {
      toast.error("Update failed");
    }
  };

  return (
    <div className="container mt-3">
      {employee ? <EmployeeForm initialData={employee} onSubmit={handleUpdate} /> : <p>Loading...</p>}
    </div>
  );
}
