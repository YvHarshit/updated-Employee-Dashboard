import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { EmployeeFormData } from "../../utils/zodValidation";

import {employeeSchema} from "../../utils/zodValidation"  // For Zod Validations

import { zodResolver } from "@hookform/resolvers/zod";
import type { Employee, UserFormProps } from "../../types/user.types";

// import { toast } from "react-hot-toast";

const SKILLS = ["React", "TypeScript", "Node", "Python", "Design", "C++", "Java"];

const inputClass ="w-full h-[45px] bg-[var(--bg)] border border-[#3a5035] rounded-md text-[#e8f0e0] text-[15px] font-sans outline-none";
const labelClass ="block text-[18px] text-[white] font-sans";
const skillButtonClass = (isSelected: boolean) => `w-[100px] h-[40px] rounded-[20px] text-[15px] font-sans cursor-pointer transition-all duration-150  
${ isSelected ? "bg-[#a8d96c] text-[var(--bg)] border-[#a8d96c] font-bold" : "bg-[var(--bg)] text-[#7a9970] border-[#3a5035] font-normal"}`


const UserForm = ({onAdd, onUpdate, editingEmployee}: UserFormProps) => {

  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, reset, watch, setValue, formState: { errors }} = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),

    defaultValues: {
      name: "", email: "", phone: "", department: "", skills: [],
    },
  });

  // eslint-disable-next-line react-hooks/incompatible-library
  const skills = watch("skills");

  const toggleSkill = (skill: string) => { 
    const currentSkills = skills || [];

    if (currentSkills.includes(skill)) {
      setValue( "skills", currentSkills.filter((s) => s !== skill),
        { shouldValidate: true } );
    } else {
      setValue("skills", [...currentSkills, skill], 
        { shouldValidate: true, });
    }
  };

  useEffect(() => {
    if (editingEmployee) {
      reset({
        name: editingEmployee.name ,
        email: editingEmployee.email ,
        phone: editingEmployee.phone ,
        department: editingEmployee.department ,
        skills: editingEmployee.skills || [],
      });
    }
  }, [editingEmployee, reset]);


  

  const onSubmit = (data: EmployeeFormData) => {
    const employeeData: Employee = {
    ...(editingEmployee?.Eid && {  Eid: editingEmployee.Eid, }), ...data, };

    if (editingEmployee) 
    { onUpdate(employeeData); } 
    else { onAdd(employeeData); }
      
    reset({
      name:"" ,
      email:"" ,
      phone:"" ,
      department: "" ,
      skills : [] ,
    });
    setSuccess(true);
    setTimeout(() => { setSuccess(false); }, 3000); 
    
  };

  return (
    <div  style={{ background: "#232f20", border: "1px solid #3a5035", borderRadius: "10px", padding: "24px",}}>
      <h2  style={{ fontFamily: "Georgia, serif", fontSize: "23px", fontWeight: 600, color: "var(--text)", marginBottom: "20px", }}>
        {editingEmployee ? "Edit Employee" : "Add New Employee"}
      </h2>

      {success && (
        <div  style={{ background: "rgba(168,217,108,0.12)", border: "1px solid #3a5035", color: "#a8d96c", borderRadius: "6px", padding: "10px 14px", fontSize: "15px", fontFamily: "Arial, sans-serif", marginBottom: "16px",}}>
          {!editingEmployee ? "Employee updated successfully!" : "Employee added successfully!"}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px",}}>

          
          <div>
            <label style ={{margin: "10px",}} className={labelClass}>Name</label> <input style ={{padding : "10px", }} className={inputClass} placeholder="Name" {...register("name")}/>
            {errors.name && ( <p className="text-red-500 text-sm mt-1"> {errors.name.message}</p>)}
          </div>

         
          <div>
            <label style ={{margin: "10px",}} className={labelClass}>Email</label>  <input style ={{padding : "10px", }} className={inputClass} placeholder="email@example.com" {...register("email")}/>
            {errors.email && ( <p className="text-red-500 text-sm mt-1"> {errors.email.message} </p> )}
          </div>

          
          <div>
            <label style ={{margin: "10px",}} className={labelClass}>Phone</label> <input style ={{padding : "10px", }} className={inputClass} placeholder="9876543210" {...register("phone")} />
            {errors.phone && ( <p className="text-red-500 text-sm mt-1"> {errors.phone.message} </p>)}
          </div>

        
          <div>
            <label style ={{margin: "10px",}} className={labelClass}>Company</label>  <input  style ={{padding : "10px", }}className={inputClass} placeholder="Company Name" {...register("department")} />
            {errors.department && ( <p className="text-red-500 text-sm mt-1"> {errors.department.message} </p> )}
          </div>
        </div>

      
        <div style={{ marginBottom: "30px" }}>
          <label className={labelClass}>Skills</label>

          <div  style={{ display: "flex", flexWrap: "wrap", gap: "8px" }} >

            {SKILLS.map((skill) => (
              <button key={skill} type="button"
                onClick={() => toggleSkill(skill)}
                className={skillButtonClass(skills?.includes(skill))}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit" className="w-[160px] h-[45px] bg-[#a8d96c] text-black rounded-[6px] py-[10px] px-[24px] text-[17px] font-bold font-sans cursor-pointer border-0 hover:scale-105 transition-all duration-300 ease-in-out"
        >
          {editingEmployee ? "Update Employee" : "Add Employee"}
        </button>
      </form>
    </div>
  );
};

export default UserForm;
