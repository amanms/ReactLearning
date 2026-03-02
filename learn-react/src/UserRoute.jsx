import { Link } from "react-router"
export default function UserRoute(){
    const userData = [
        {id:1,name:"Aman"},
        {id:2,name:"Bruce"},
        {id:3,name:"Tony"},
        {id:4,name:"Max"},
        {id:5,name:"David"},
    ]
    return(
        <div>
            <h1>User page</h1>
            {
                userData.map((item)=>(
                    <div key={item.id} style={{marginLeft:"20px"}}>
                    <h4><Link to={"/user/"+item.id}>{item.name}</Link></h4>
                    </div>
                ))
            }
        </div>
    )
}