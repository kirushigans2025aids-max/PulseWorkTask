import { useForm } from "react-hook-form";
function FormComponent(){
    // const[name,setName]=useState("");
    // const[age,setAge]=useState("");
    // const[email,setEmail]=useState("");
    // const[password,setPassword]=useState("");
    // return(
    //     <>
    //     <form>
    //         <input
    //          placeholder="Enter your name"
    //          value={name}
    //          onChange={(e) => setName(e.target.value)}
    //          />
           
    //         <h1><input
    //          placeholder="Enter your age"
    //          value={age}
    //          onChange={(e) => setAge(e.target.value)}
    //          /></h1>
    //         <h1><input
    //           placeholder="Enter your email"
    //             value={email}
    //             onChange={(e) => setEmail(e.target.value)}
    //         /></h1>
    //         <h1><input              
    //             placeholder="Enter your password"
    //             value={password}
    //             onChange={(e) => setPassword(e.target.value)}
    //             type="password"
    //         /></h1>
    //         </form>
    //         </>
    // )
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "" },
  })

  const onSubmit = (data) => console.log(data)

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        aria-invalid={errors.email ? "true" : "false"}
        {...register("email", { required: "Email is required" })}
      />
      {errors.email && <p role="alert">{errors.email.message}</p>}

      <button type="submit">Submit</button>
    </form>
  )
}
export default FormComponent