import mongoose from "mongoose";

export interface Employee {
  readonly Eid: string ;
  name: string;
  email: string;
  phone: string;
  department: string;
  skills: string[];
}



const employeeSchema = new mongoose.Schema<Employee>({

  Eid: {
    type: String,
  },

  name: {
    type: String,
    
  },

  email: {
    type: String,
  },

  phone: {
    type: String,
  },

  department: {
    type: String,
  },

  skills: {
    type: [String],
    default: [],
  },
});

const Employee: mongoose.Model<Employee> = mongoose.model<Employee>("Employee", employeeSchema);

export default Employee;

// const employeeSchema = new mongoose.Schema<Employee>({

//   Eid: {
//     type: String,
//     unique: [ true, "Employee ID must be unique"],
//     required: [true, "Employee ID is required"],
//   },

//   name: {
//     type: String,
//     required: [true, "Name is required"],
//     minlength: [2, "Name must be at least 2 characters"],
//     match: [/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces"],
//   },

//   email: {
//     type: String,
//     required: [true, "Email is required"],
//     unique: true,
//     match: [
//       /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//       "Please provide a valid email address",
//     ],
//   },

//   phone: {
//     type: String,
//     required: [true, "Phone number is required"],
//     match: [/^[0-9]{10}$/, "Phone number must be exactly 10 digits"],
//   },

//   department: {
//     type: String,
//     required: [true, "Department is required"],
//   },

//   skills: {
//     type: [String],
//     default: [],
//   },
// });

// const Employee: mongoose.Model<Employee> = mongoose.model<Employee>("Employee", employeeSchema);

// export default Employee;
