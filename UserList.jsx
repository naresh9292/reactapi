// import { useEffect, useState } from 'react';
// import './App.css';

// function UserList() {
//   const [userData,setUserData]=useState([]);
//   useEffect(()=> {
//     getUserData();
//   },[])
//  const getUserData = async () => {
//   const url = "http://localhost:3000/users";
  
//     const response = await fetch(url);

//     let data = await response.json();
//     console.log(data);
//     setUserData(data);
 
// };
 
//   return (
//     <div>
      
    
//       <ul className='user-list user-list-head'>
//           <li>Name</li>
//           <li>Email</li>
//           <li>Age</li>
//         </ul>
//      {
//       userData && userData.map((user)=> (
//         <ul key={user.name} className='user-list'>
//           <li>{user.name}</li>
//           <li>{user.email}</li>
//           <li>{user.age}</li>
//         </ul>
//       ))
//      }
//     </div>
//   );
// }

// export default UserList;

//.......................................integrate delete method api.....................

import { useEffect, useState } from 'react';
import './App.css';

function UserList() {
  const [userData,setUserData]=useState([]);
  useEffect(()=> {
    getUserData();
  },[])
 const getUserData = async () => {
  const url = "http://localhost:3000/users";
  
    const response = await fetch(url);

    data = await response.json();
    console.log(data);
    setUserData(data);
 
};

const deleteUser =async (id) => {
     const url = "http://localhost:3000/users";
     const response = await fetch(url+"/"+id,{
        method:'delete'
     })
     delData = await response.json();
     if(delData) {
        alert("record deleted")
        getUserData()
     }
}
 
  return (
    <div>
      
    
      <ul className='user-list user-list-head'>
          <li>Name</li>
          <li>Email</li>
          <li>Age</li>
          <li>Action</li>
        </ul>
     {
      userData && userData.map((user)=> (
        <ul key={user.name} className='user-list'>
          <li>{user.name}</li>
          <li>{user.email}</li>
          <li>{user.age}</li>
          <li><button onClick={()=> deleteUser(user.id)}>Delete</button></li>
        </ul>
      ))
     }
    </div>
  );
}

export default UserList;