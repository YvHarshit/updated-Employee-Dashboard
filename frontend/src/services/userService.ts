import type { Employee } from "../types/user.types"
const API_URL = '/api'


const hasDashboardFields = (employee: Employee): boolean => {
  return [employee.name, employee.email, employee.phone, employee.department].every(
    (value) => typeof value === 'string' && value.trim().length > 0
  )
}
export const fetchUsers = async (): Promise<Employee[]> => {
  const response = await fetch(`${API_URL}/users`)

  if (!response.ok) {
    throw new Error('Failed to fetch users')
  }
  const users: Employee[] = await response.json()
  return users.filter(hasDashboardFields)
}

export const addUser = async (user: Employee): Promise<Employee> => {

  const response = await fetch(`${API_URL}/add-user`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(user)
    })

  if (!response.ok) {
    throw new Error('Failed to add user')
  }
  const savedUser: Employee = await response.json()
  return savedUser
}


export const deleteEmployee = async (Eid: string): Promise<Employee> => {
  const response = await fetch(`/api/user/${Eid}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete employee");
  }
  return response.json();
};

export const updateEmployee = async (employee: Employee): Promise<Employee> => {

  if (!employee.Eid) {
    throw new Error("Employee ID is required");
  }

  const response = await fetch(`/api/user/${employee.Eid}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(employee),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update employee");
  }
  return response.json();
};