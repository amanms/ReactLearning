import { useContext } from "react";
import { SubjectVal } from "./ContextData";

function SubjectContext(){
    const subject = useContext(SubjectVal)
    return(
        <>
        <div style={{background:'Yellow',padding:'10'}}>
            <h1>Subject block</h1>
            <h3>Subject is {subject}</h3>
        </div>
        </>
    )

}
export default SubjectContext;