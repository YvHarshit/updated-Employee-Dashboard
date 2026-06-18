export interface ApiUser {
  Eid: string
  name: string
  email: string
  phone: string
  username: string
  department: {
    name: string
  }
}

export interface Employee {
  Eid?: string
  _id?: string
  name: string
  email: string
  phone: string
  username?: string
  department?: string
  skills: string[]
}


export interface UserCardProps {
  employee: Employee
  isHighlighted: boolean     
  onDelete: (eid: string) => void
  onEditClick: (employee: Employee) => void;
}

export interface UserFormProps {
  onAdd: (employee: Employee) => void;
  onUpdate: (employee: Employee) => void;
  editingEmployee: Employee | null;
}

export interface UserListProps {
  employees: Employee[]
  topDomain: string
  onDelete: (eid: string) => void
  onEditClick: (employee: Employee) => void;
}