import { useEffect, useState } from 'react'

import ZodUserForm from '../components/forms/ZodUserForm'
import SearchBar from '../components/users/SearchBar'
import { fetchUsers , addUser, deleteEmployee, updateEmployee} from '../services/userService'
import type { Employee } from '../types/user.types'
import {filterEmployees, getMostCommonDomain,countByDomain,countPerCompany} from '../utils/filterUsers'
import { sortByUsernameLengthDesc } from '../utils/sortUsers'
import UserCard from '../components/users/UserCard'

const Dashboard = () => {

  const [employees, setEmployees] = useState<Employee[]>([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);



useEffect(() => {
  const loadData = async () => {
    try {
      setError('')

      const users = await fetchUsers()
      const sorted = sortByUsernameLengthDesc(users)
      setEmployees(sorted)
      
    } catch (err) {
      console.error('Failed to fetch users:', err)
      setError('Could not load employees. Check that the backend is running on port 5000.')
    }
  }
  loadData()
},[])

  const handleAddEmployee = async (newEmployee: Employee) => {
  try {
    const savedEmployee = await addUser(newEmployee)
    setEmployees((prevEmployees) => sortByUsernameLengthDesc([...prevEmployees,savedEmployee]))
  } 
  catch (err) {
  console.error( 'Failed to add employee:',err)
  }}



const handleDelete = async (Eid: string) => {
  try {
    await deleteEmployee(Eid)
    setEmployees((prevEmployees) => prevEmployees.filter((emp) => emp.Eid !== Eid));
    alert("Employee deleted successfully");

  } catch (error) {
    console.error(error);
    alert("Failed to delete employee");
  }
};

const handleUpdate = async (employee: Employee) => {
  if (!employee.Eid) {
    alert("Missing Employee ID");
    return;
  }
  try {
    const updatedEmployee = await updateEmployee(employee);

    setEmployees(prev =>
      prev.map(emp => (emp.Eid === updatedEmployee.Eid ) ? updatedEmployee : emp)
    );

    setEditingEmployee(null); 
    
  } 
  catch (error) {
  console.error(error);
  alert("Failed to update employee, Email already exists");
  }
};

const handleEditClick = (employee: Employee) => {
  setEditingEmployee(employee);

  window.scrollTo({
    top: document.body.scrollHeight,
    behavior: 'smooth',
  });
};

  // Analytics
  const topDomain = getMostCommonDomain(employees)

  const topDomainCount = countByDomain(employees,topDomain)

  const companyCounts = countPerCompany(employees)

  const sortedCompanies = Object.entries(companyCounts)
    .sort((a, b) => b[1] - a[1])

  const filteredEmployees = filterEmployees(employees, search)

  return (

    <div style={{maxWidth: '1100px', margin: '0 auto', padding: '40px 24px'}} >

      <div style={{ marginBottom: '40px' }}>
        <h1
          style={{fontSize: '40px',color: 'var(--text)',fontWeight: 700,justifyContent: 'center',display: 'flex',fontFamily: 'Georgia, serif'}}>
           Employee Dashboard  
        </h1>
      </div>


      

      <div style={{ marginBottom: '20px' }}className="grid grid-cols-2 gap-4">
        <div
          style={{background: '#232f20',border: '1px solid #3a5035',borderRadius: '8px',padding: '18px'}}>
          <p
            style={{fontSize: '28px',fontFamily: 'Georgia, serif',color: '#a8d96c'}}>

            {employees.length}

          </p>

          <p
            style={{fontSize: '14px',color: '#7a9970',fontFamily: 'sans-serif',textTransform: 'uppercase',marginTop: '4px' }} >
            Total Employees
          </p>
        </div>


        <div
          style={{background: '#232f20',border: '1px solid #3a5035',borderRadius: '8px',padding: '18px'}}>
          <p
            style={{fontSize: '28px',fontFamily: 'Georgia, serif',color: '#a8d96c'}} >

            {filteredEmployees.length}

          </p>

        


          <p
            style={{fontSize: '14px',color: '#7a9970',fontFamily: 'sans-serif',textTransform: 'uppercase',marginTop: '4px'}}>
            Search Results
          </p>
        </div>
      </div>


        <h2 className="text-2xl font-serif "> Company Analytics </h2>

      <div
        style={{marginTop: '10px',background: '#2c3d28',border: '1px solid #a8d96c',borderRadius: '8px',padding: '16px 20px',marginBottom: '24px',display: 'flex',alignItems: 'center',gap: '12px',flexWrap: 'wrap',}}>

        <span
          style={{width: '8px',height: '8px',background: '#a8d96c',borderRadius: '50%',flexShrink: 0,display: 'inline-block'}}/>

        <p
          style={{fontSize: '15px',fontWeight: 500,fontFamily: 'Arial, sans-serif',color: 'var(--text)'}}>

          Most common email domain:{' '}

          <strong style={{ color: '#a8d96c' }}>  @{topDomain} </strong>

          {' '}—{' '}

          <span style={{ color: '#7a9970' }}>   {topDomainCount} employees </span>

        </p>

      </div>


     

      <div
        style={{ background: '#232f20', border: '1px solid #3a5035', borderRadius: '8px', padding: '20px', marginBottom: '32px'}}>

        <h2
          style={{fontSize: '19px',color: 'var(--text)',marginBottom: '14px'}}
        >
          Employees per Company
        </h2>


        <div
          style={{display: 'grid',gridTemplateColumns:'repeat(auto-fill, minmax(200px, 1fr))',gap: '8px'}}>

          {sortedCompanies.map(([company, count]) => (

            <div
              key={company}
              style={{display: 'flex',justifyContent: 'space-between',alignItems: 'center',background: 'var(--bg)',border: '1px solid #3a5035',borderRadius: '6px',padding: '8px 12px',}}>

              <span
                style={{fontSize: '17px',color: 'var(--text)',fontFamily: 'Arial, sans-serif'}}>
                {company}
              </span>

              <span
                style={{color: '#a8d96c',fontSize: '17px',fontWeight: 700,fontFamily: 'Arial, sans-serif'}}>
                {count}
              </span>

            </div>
          ))}
        </div>
      </div>

 <h2 className="text-2xl font-serif "> Employees List </h2>
      
<div style={{ marginBottom: '20px', marginTop: '10px' }}>
  <SearchBar search={search} setSearch={setSearch} />
</div>

{error ? ( <p style={{ color: '#ffb4a8', textAlign: 'center', padding: '48px 0', fontSize: '14px' }}> {error} </p> ) : 
(
  <div style={{ marginBottom: '20px' }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {filteredEmployees.length === 0 ? (
      <p className="text-center py-12 text-sm">No employees found.</p>) : 
      (
      filteredEmployees.map(emp => (
        <UserCard
          key={emp.Eid}
          employee={emp}
          isHighlighted={emp.email.endsWith('@' + topDomain)}
          onDelete={handleDelete}
          onEditClick={handleEditClick}
        />
      ))
    )}
  </div>
)}

<h2 className="text-2xl font-serif "> Registration </h2>

      <div style={{ marginTop: '10px' }}>
      <ZodUserForm
        onAdd={handleAddEmployee}
        onUpdate={handleUpdate}
        editingEmployee={editingEmployee}
/>
      </div>

    </div>
  )
}

export default Dashboard
