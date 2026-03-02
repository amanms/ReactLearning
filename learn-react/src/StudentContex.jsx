import SubjectContext from "./SubjectContext"
function StudentContext(){

    return(
        <>
        <div style={{background:'green',padding:'10'}}>
            <h1>Student block</h1>
            <SubjectContext/>
        </div>
        </>
    )

}
export default StudentContext;