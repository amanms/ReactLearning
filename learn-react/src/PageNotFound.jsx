import { Link } from "react-router";

export default function PageNotFound(){
    return(
        <div style={{textAlign:'center'}}>
            <h1>Page Not found</h1>
            <div>
                <Link to="/">Go to Home page</Link>
            </div>
            <img src="https://media.istockphoto.com/id/860463522/vector/404-error-page-template-for-website-404-alert-flat-design.jpg?s=612x612&w=0&k=20&c=ad0D5cQqnRMRcyQtaFdrk4GgO9LYRYl06V4MReZKsOE=">
            </img>
        </div>
    )
}