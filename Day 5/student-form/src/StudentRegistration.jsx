
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";


const studentSchema = z.object({
  name: z.string().min(3, "Name must contain at least 3 characters"),
  email: z.string().email("Enter a valid email address"),
  age: z.number().min(1, "Age must be a valid number"),
  password: z.string().min(8, "Password must contain at least 8 characters")
});

function StudentRegistration() {

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: zodResolver(studentSchema)
  });

  const onSubmit = (data) => {
    console.log("Student Details:", data);
    alert("Registration Successful!");
    reset();
  };

  return (
    <div className="container">
      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit(onSubmit)}>

        <label>Name</label>
        <input type="text" placeholder="Enter your name" {...register("name")} />
        <p className="error">{errors.name?.message}</p>

        <label>Email</label>
        <input type="email" placeholder="Enter your email" {...register("email")} />
        <p className="error">{errors.email?.message}</p>

        <label>Age</label>
        <input type="number" placeholder="Enter your age" {...register("age", { valueAsNumber: true })} />
        <p className="error">{errors.age?.message}</p>

        <label>Password</label>
        <input type="password" placeholder="Enter your password" {...register("password")} />
        <p className="error">{errors.password?.message}</p>

        <button type="submit">Register</button>

      </form>
    </div>
  );
}

export default StudentRegistration;
