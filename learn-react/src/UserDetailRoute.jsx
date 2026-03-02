import { Link } from "react-router";
import { useParams } from "react-router";
export default function UserDetailRoute(){
    const useparams = useParams();
    console.log(useparams.id);
    return(
        <div>
            <h4><Link to="/">Go to home</Link></h4>
            <h1>User detail page</h1>
            <h4>User id is {useparams.id}</h4>
        </div>
    )
}