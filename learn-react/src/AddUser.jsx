function AddUser({setUser}){
    return(
        <div>
            <h3>Add User component</h3>
            <input type="text" onChange={(event)=>setUser(event.target.value)} placeholder="enter user"></input>
        </div>
    )
}
export default AddUser;