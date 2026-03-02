import { useRef } from "react";
function UseRef(){
    const inputRef = useRef();
    const inputHandler = ()=>{
        inputRef.current.focus();
        inputRef.current.style.color='green';

    }
    const toggleInput = ()=>{
        if(inputRef.current.style.display!='none'){
            inputRef.current.style.display='none'
        }
        else{
            inputRef.current.style.display='inline'
        }
    }
    return(
        <>
            <button onClick={toggleInput}>Toggle</button>
            <input ref={inputRef} type="text" placeholder="Enter password"></input>
            <button onClick={inputHandler}>change focus</button>
        </>
    )
}
export default UseRef;