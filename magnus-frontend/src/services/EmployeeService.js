import axios from 'axios';

const API_URL = 'http://localhost:8080/api/employees';

export function addEmployee(employeeData) {
  return axios.post(API_URL, employeeData);
}

export function getAllEmployees() {
  return axios.get(API_URL);
}

export function getEmployeeById(id) {
  return axios.get(`${API_URL}/${id}`);
}

export function updateEmployee(id, data) {
  return axios.put(`${API_URL}/${id}`, data);
}

export function deleteEmployee(id) {
  return axios.delete(`${API_URL}/${id}`);
}
