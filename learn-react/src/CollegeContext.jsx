import StudentContext from "./StudentContex"
function CollegeContext(){

    return(
        <>
        <div style={{background:'skyblue',padding:'10'}}>
            <h1>College block</h1>
            <StudentContext/>
        </div>
        </>
    )

}
export default CollegeContext;