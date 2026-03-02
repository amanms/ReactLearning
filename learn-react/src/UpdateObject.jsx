import { useState, useEffect } from "react"

function UpdateObject(){

    const [data,setData] = useState({
        name:'Aman',
        Address:{
            city:'Delhi',
            country:'India'
        }
    })

    const handleName = (name) => {
        setData(prev => ({
        ...prev,
        name
        }));
    };

    const handleCity = (city) => {
        setData(prev => ({
        ...prev,
        Address: {
            ...prev.Address,
            city
        }
        }));
    };

    useEffect(() => {
        console.log("Updated data:", data);
    }, [data]);

    return(
        <>
            <input type="text" onChange={(event)=>handleName(event.target.value)} placeholder="enter user"></input>
            <input type="text" onChange={(event)=>handleCity(event.target.value)} placeholder="enter city"></input>
            <h3>User name:{data.name}</h3>
            <h3>User city:{data.Address.city}</h3>
        </>
    )

}
export default UpdateObject