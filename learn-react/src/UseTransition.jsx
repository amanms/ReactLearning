import { useTransition } from "react"

function UseTransition(){
    const [pending,setPending] = useTransition();
    const handleClick = ()=>{
        setPending(async ()=>{
            await new Promise(res=>setTimeout(res,2000))
        })
    }
    return(
        <>
        {
            pending && <img style={{width:"100px"}} src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Loading_icon.gif"></img>
        }
            
            <button disabled={pending} onClick={handleClick}>click</button>
        </>
    )
}
export default UseTransition;