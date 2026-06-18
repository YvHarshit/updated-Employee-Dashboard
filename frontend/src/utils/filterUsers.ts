import type { Employee } from '../types/user.types'

export const filterEmployees = (employees: Employee[], search: string): Employee[] => {
  if (!search) return employees
  return employees.filter(emp =>
    (emp.name || '').toLowerCase().includes(search.toLowerCase())
  )
}

// most common email domain
export const getMostCommonDomain = (employees: Employee[]): string => {
  if (employees.length === 0) return '-'

  const domainCount: Record<string, number> = {}

  employees.forEach(emp => {
    const parts = (emp.email || '').split('@')
    if (parts.length === 2) {
      const domain = parts[1]
      domainCount[domain] = (domainCount[domain] || 0) + 1
    }
  })

  
  let topDomain = '-'
  let topCount = 0

  Object.entries(domainCount).forEach(([domain, count]) => {
    if (count > topCount) {
      topCount = count
      topDomain = domain
    }
  })
  return topDomain
}


export const countByDomain = (employees: Employee[], domain: string): number => {
  return employees.filter(emp => (emp.email || '').endsWith('@' + domain)).length
}

export const countPerCompany = (employees: Employee[]): Record<string, number> => {
  const result: Record<string, number> = {}
  employees.forEach(emp => {
    if (!emp.department) return
    result[emp.department] = (result[emp.department] || 0) + 1
  })
  return result
}
