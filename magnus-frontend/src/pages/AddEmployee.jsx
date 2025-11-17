// src/pages/AddEmployee.jsx
import EmployeeForm from "../components/EmployeeForm";
import { addEmployee } from "../services/EmployeeService";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function AddEmployee() {
  const navigate = useNavigate();

  const handleAdd = async (data) => {
    try {
      await addEmployee(data);
      toast.success("Employee added successfully!");
      navigate("/employee-list");
    } catch (err) {
      toast.error("Failed to add employee");
    }
  };

  return (
    <div className="container mt-3">
      <EmployeeForm onSubmit={handleAdd} />
    </div>
  );
}
