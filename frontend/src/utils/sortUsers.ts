import type { Employee } from '../types/user.types'


export const sortByCompanyAsc = (employees: Employee[]): Employee[] => {
  return [...employees].sort((a, b) =>
    (a.department || '').localeCompare(b.department || '')
  )
}


export const sortByUsernameLengthDesc = (employees: Employee[]): Employee[] => {
  return [...employees].sort((a, b) => {
    
    
    const companyDiff = (a.department || '').localeCompare(b.department || '')
    if (companyDiff !== 0) return companyDiff

    
    return (b.name || '').length - (a.name || '').length
  })
}
