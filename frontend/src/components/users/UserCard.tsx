import type { UserCardProps } from '../../types/user.types'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'

const h3Class = "text-[18px] text-[white] font-[serif] "; 

const UserCard = ({ employee, isHighlighted, onDelete, onEditClick }: UserCardProps) => {

  return (
    <div style={{background: isHighlighted ? '#2c3d28' : '#232f20',border: `1px solid ${isHighlighted ? '#a8d96c' : '#3a5035'}`,borderRadius: '8px',padding: '16px',position: 'relative',transition: 'border-color 0.2s',}}>

     <h3 className = {h3Class}>
      Emp ID : {employee.Eid}
      </h3>

      <h3 style={{fontSize: '18px', fontWeight: 700, marginBottom: '4px',fontFamily: 'Georgia, serif'}}>
        Name : {employee.name}
      </h3>

      <p style={{ fontSize: '16px', marginBottom: '2px',fontFamily: 'Georgia, serif' }}>
        Email : {employee.email}
      </p>

     
      <p style={{ fontSize: '15px', color: '#a8d96c', marginBottom: '10px',fontFamily: 'Georgia, serif' }}>
        Phone : {employee.phone}
      </p>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        
        <div>
          <span style={{background: 'var(--bg)',border: '1px solid #3a5035',fontFamily: 'Georgia, serif',fontSize: '17px', padding: '3px 10px'}}>
            Company : {employee.department}
          </span>
        </div>
      </div>

      <div className='flex flex-wrap gap-4 mt-3 float-right mt-4'>
         
          <button           
           onClick={() => {
            if (window.confirm('Are you sure you want to delete employee of ID ' + employee.Eid + '?')) {
              if (employee.Eid) { onDelete(employee.Eid) }
            }
          }}> <DeleteIcon className="text-[#FF5C5C] cursor-pointer"/> </button>

         
          
          <button
  onClick={() => {
    if (window.confirm('Are you sure you want to edit employee of ID ' +employee.Eid +'?')) {
    onEditClick(employee);
    }
  }}
>
  <EditIcon className="text-[#a8d96c] cursor-pointer" />
</button>
         
  </div>
</div>
  )
}



export default UserCard
