import { useState } from "react";
import { useEffect } from "react";
function Counter(){
    
//     const [attendance, setAttendance] = useState(75);
//     const[name, setName] = useState({
//         name: "Mala",
//         age: 20
//     });
//     const[age, setAge] = useState(19);
//     const[message, setMessage] = useState("Hello, this is my first message");
//     const[student, setStudent] = useState({
//         name: "Mala",
//         age: 20,
//         marks: 75   
//     });

//     function increment(){
//         setAttendance(attendance + 1);
//         console.log(attendance);
//     }
//      function incrementButton(){
//        setName((prev)=>({
//         ...prev,
//         name:"arun"
//        }));
    
// }
//      function decrement(){
//         setAttendance(attendance - 1);
//         console.log(attendance);
//     }
//     function multiple(){
//         setAttendance(attendance * 2);
//         console.log(attendance);
//     }
//     function incrementmarks(){
//         setStudent((prev)=>({
//             ...prev,
//             marks: prev.marks + 5
//         }));
//     }
//     function incrementButton(){
//        setStudent((prev)=>({
//         ...prev,
//         name:"arun"
//        }));
    
// }
//      function resetButton(){
//         setStudent((prev)=>({
//             ...prev,
//             marks: 0
//         }));
//     }

//     return(
//         <>
//         {/* <h1>Attendance: {attendance}</h1>
//         <button onClick={increment}>Increment</button>
//         <button onClick={decrement}>Decrement</button>
//         <button onClick={multiple}>Multiple</button>
//         <h1>Name: {name.name}</h1>
        
//         <h1>Age: {name.age}</h1>
//         <h1><button onClick={incrementButton}>Update Name</button></h1>
//         <h1>Message: {message}</h1> */}
//         <h1>Name: {student.name}</h1>
//         <h1>Age: {student.age}</h1>
//         <h1>Marks: {student.marks}</h1>
//         <h1><button onClick={incrementmarks}>Increment Marks</button></h1>

//         <h1><button onClick={incrementButton}>Update Name</button></h1>
//         <h1><button onClick={resetButton}>Reset Marks</button></h1>
//         </>
//     )
    const [attendance, setAttendance] = useState(0)
    useEffect(()=>{
        console.log("Hi useEffect is called");
    },[attendance])
    function increment(){
        setAttendance(attendance + 1);
    }
    return(
        <>
        <h1>hi</h1>
        <h1>hi</h1>
        <button onClick={increment}>Increment</button>
        </>
    );
       }
    

export default Counter



//     const[name, setName] = useState({
//         name: "Kirushiga",
//         age: 20
//     });
//     const[age, setAge] = useState(19);
//     const[message, setMessage] = useState("Hello, this is my first test");
//     const[student, setStudent] = useState({
//         name: "Kirushiga",
//         age: 20,
//         marks: 75   
//     });

//     function increment(){
//         setAttendance(attendance + 1);
//         console.log(attendance);
//     }
//     function incrementButton(){
//        setName((prev)=>({
//         ...prev,
//         name:"Mithran"
//        }));
    
// }
//      function decrement(){
//         setAttendance(attendance - 1);
//         console.log(attendance);
//     }
//     function multiple(){
//         setAttendance(attendance * 2);
//         console.log(attendance);
//     }
//     function incrementmarks(){
//         setStudent((prev)=>({
//             ...prev,
//             marks: prev.marks + 5
//         }));
//     }
//     function incrementButton(){
//        setStudent((prev)=>({
//         ...prev,
//         name:"Mithran"
//        }));
    
// }
//      function resetButton(){
//         setStudent((prev)=>({
//             ...prev,
//             marks: 0
//         }));
//     }
//     return(
//         <>
//         <h1>Attendance: {attendance}</h1>
//         <button onClick={increment}>Increment</button>
//         <button onClick={decrement}>Decrement</button>
//         <button onClick={multiple}>Multiple</button>
//         <h1>Name: {name.name}</h1>
        
//         <h1>Age: {name.age}</h1>
//         <button onClick={incrementButton}>update</button>
//         <h1>Message: {message}</h1>
//         <h1>Name: {student.name}</h1>
//         <h1>Age: {student.age}</h1>
//         <h1>Marks: {student.marks}</h1>
//         <button onClick={incrementmarks}>Increment Marks</button>
//         <button onClick={incrementButton}>Update Name</button>
//         <button onClick={resetButton}>Reset Marks</button>
//         </>
//     )
    


