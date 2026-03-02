import { Link, Outlet } from "react-router";
import "./css/header.css";
export default function CollegeRoute(){
    return(
        <>
            <div className="college" style={{textAlign:'center'}}>
                <h2>Colleges</h2>
                <Link className="link" to="/">Go to home</Link>
                <br></br>
                <Link className="link" to="">Students</Link>
                <Link className="link" to="department">Departments</Link>
                <Link  className="link" to="detail">Details</Link>
                <Outlet/>
            </div>
        </>
    )
}