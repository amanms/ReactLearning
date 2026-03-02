import { useEffect, useState } from "react";

function FetchGetApi(){

    const [userData,setUserData] = useState([]);
    useEffect(()=>{
        getUserData()
    },[])

    async function getUserData(){
        const url = "https://dummyjson.com/users";
        let response = await fetch(url);
        response = await response.json();
        setUserData(response.users)
    }
    //console.log(userData);
    return(
        <>
            <h1>Fetch data from dummy API</h1>
            {
                userData.map((item,index)=>(
                    <ul key={index}>
                        <li>{item.firstName}</li>
                        <li>{item.lastName}</li>
                        <li>{item.age}</li>
                    </ul>
                ))
            }
        </>
    )

}
export default FetchGetApi