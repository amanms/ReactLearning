import { useEffect, useState } from "react";
import Counter from "./Counter";

function Useffect(){
    const [counter,setCounter] = useState(0);
    const [data,setData] = useState(0);
    const [display,setDisplay] = useState(true)

    useEffect(()=>{
        logCounter()
    },[])
    function logCounter(){
        console.log("counter called",counter)
    }
    

    return(
        <div>
            {
                display?<Counter count={counter}/>:null
            }
            
            <button onClick={()=>setCounter(counter+1)}>counter {counter}</button>
            <button onClick={()=>setData(data+1)}>data {data}</button>
            <button onClick={()=>setDisplay(!display)}>Toggle</button>
        </div>
    )
}
export default Useffect;