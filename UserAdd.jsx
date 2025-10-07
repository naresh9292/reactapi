import { useState } from "react"

function UserAdd() {

    const [name,setName]= useState('');
    const [email,setEmail]= useState('');
    const [age,setAge]= useState('');

    const createUser =async () => {
        console.log(name,email,age);
        const url = "http://localhost:3000/users";
        let response = await fetch(url,{
            method:'post',
            body:JSON.stringify({name,email,age})
        });
        response = await response.json();
        if(response) {
            alert("new user added")
        }
    }
    return (
       <div>
         <h1>Add new user</h1>
        <input type="text" onChange={(event)=> setName(event.target.value)} placeholder="Enter name" /><br /><br />
        <input type="text" onChange={(event)=> setEmail(event.target.value)} placeholder="Enter email" /><br /><br />
        <input type="text" onChange={(event)=> setAge(event.target.value)} placeholder="Enter age" /><br /><br />
        <button onClick={createUser}>Add User</button>
       </div>
    )
}

export default UserAdd