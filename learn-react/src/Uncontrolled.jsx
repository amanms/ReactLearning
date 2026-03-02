import { useRef } from "react";

function Uncontrolled(){
    const handleSubmit = (event)=>{
        event.preventDefault();
        const user = document.querySelector("#user").value;
        const password = document.querySelector("#password").value;
        console.log(user,password);
    }

    const userRef = useRef();
    const passwordRef = useRef();

    const handleRefSubmit = (event)=>{
        event.preventDefault();
        const user = userRef.current.value;
        const password = passwordRef.current.value;
        console.log(user,password);
    }

    return(
        <>
            <h1>uncontrolled componenets</h1>
            <form action="post" onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter your name" id="user"></input>
                <br></br>
                <br>
                </br>
                <input type="password" placeholder="password" id="password"></input>
                <button>Save</button>
            </form>
            <hr>
            </hr>
            <h1>uncontrolled componenets using useRef</h1>
            <form action="post" onSubmit={handleRefSubmit}>
                <input type="text" ref={userRef} placeholder="Enter your name" ></input>
                <br></br>
                <br>
                </br>
                <input type="password" ref={passwordRef} placeholder="password"></input>
                <button>Save</button>
            </form>
        </>
    )
}
export default Uncontrolled