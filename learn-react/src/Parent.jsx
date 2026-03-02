import { useState } from "react"
import AddUser from "./AddUser"
import DisplayUser from "./DisplayUser";
function Parent(){
    const [user,setUser] = useState('');
    return(
        <>
            <AddUser setUser={setUser}/>
            <DisplayUser user={user}/>
        </>
    )

}
export default Parent