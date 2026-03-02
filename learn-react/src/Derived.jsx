import { useState } from "react";

function Derived(){
    const [users,setUsers] = useState([]);
    const [user,setUser] = useState();

    const handleClick = ()=>{
        setUsers([...users,user])
    }
    const totalUser = users.length;
    const lastUser = users[users.length-1];
    return(
        <>
            <h2>Total users : {totalUser}</h2>
            <h2>Last User: {lastUser}</h2>
            {
                users.map((item,index)=>(
                    <h4 key={index}>user:{item}</h4>
                ))
            }
            <input type="text" onChange={(event)=>setUser(event.target.value)} placeholder="Enter user"></input>
            <br></br>
            <button onClick={handleClick}>Add User</button>
            
        </>
    )
}
export default Derived;