import { useState } from "react";
import { SubjectVal } from "./ContextData";
import CollegeContext from "./CollegeContext";
function WrapperContext(){
    const [name,setName] = useState('');
    return(
        <>
        <div style={{background:'orange',padding:10}}>
        <SubjectVal.Provider value={name}>
          <select onChange={(event)=>setName(event.target.value)}>
            <option value="">Select subject</option>
            <option value="math">Maths</option>
            <option value="english">English</option>
            <option value="hindi">Hindi</option>
            <option value="bengali">Bengali</option>
          </select>
          <h1>Context API</h1>
          <CollegeContext/>
        </SubjectVal.Provider>
      </div>
      </>
    )
}
export default WrapperContext;