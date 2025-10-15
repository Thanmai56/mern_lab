import React from "react";  
import axios from "axios";

function Students() {
    const [name,setName]=React.useState("");
    const [email,setEmail]=React.useState("");
    const [cource,setCource]=React.useState("");
    const [students,setStudents]=React.useState([]);
    const SubmitData=(e)=>{
        e.preventDefault();
        const student={name,email,cource};

    
    axios.post('http://localhost:3000/students', student)
        .then((response) => {
            console.log(response.data);
            setStudents([...students, student]);


        })
        .catch(function (error) {
            console.log(error);
        });
    }
    
    return (
        <div>
            <h1>Add Students</h1>
           <form onSubmit={SubmitData}>
            <input type="text" placeholder="Name"  value={name}onChange={(e)=>setName(e.target.value)}/><br />
            <input type="email" placeholder="Email" value={email}onChange={(e)=>setEmail(e.target.value)}/><br />
            <input type="text" placeholder="Cource" value={cource}onChange={(e)=>setCource(e.target.value)}/><br />
            <button type="submit">Add Student</button>
           </form>
           <h1>Students List</h1>
           <div>
            <p>{students.name}</p>
            <p>{students.email}</p>
            <p>{students.cource}</p>
           </div>
        </div>
    );
}
export default Students;