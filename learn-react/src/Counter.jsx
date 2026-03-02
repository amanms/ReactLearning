import { useEffect } from "react";

function Counter({count}){

    useEffect(()=>{
        handleProps()
    },[count])
    function handleProps(){
        console.log('Updating  state');
    }

    useEffect(()=>{
        console.log("Mounting phase");
    },[])

    useEffect(()=>{
        return()=>{
            console.log("Unmount state");
        }
    },[])
    
    return(
        <div>
            <h1>Counter value {count}</h1>
        </div>
    )
}
export default Counter;