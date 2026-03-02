import { useState } from "react";
function Learncss() {

    const [cardStyle,setCardStyle] = useState(
        {
            border: "1px solid #ffffff",
            background: " #cccccc42",
            boxShadow: "1px 1px 1px 1px #ccc",
            width: "200px",
            margin:"10px",
        }
    )
    const [textcolor,setTextColor] = useState('black');
    const [grid,setGrid] = useState(true);

    function handleCardStyle(bgcolor,textcolor){
        console.log(bgcolor,textcolor);
        setCardStyle(
            {...cardStyle,backgroundColor:bgcolor}
        )
        setTextColor(textcolor);
    }
  return (
    <>
    <button onClick = {()=>handleCardStyle('gray','red')}>Default theme</button>
    <button onClick = {()=>handleCardStyle('green','black')}>Grey theme</button>
    <button onClick = {()=>setGrid(!grid)}>Toggle grid</button>
    <div style={{display:grid?'flex':'block',flexWrap:"wrap"}}>
        <div style={cardStyle}>
            <img src="../src/assets/react.svg" alt="user image"></img>
            <div style={{padding:"5px",color:textcolor}}>
                <h4>Aman Raj</h4>
                <p>Software developer</p>
            </div>
        </div>
        <div style={cardStyle}>
            <img src="../src/assets/react.svg" alt="user image"></img>
            <div style={{padding:"5px",color:textcolor}}>
                <h4>Aman Raj</h4>
                <p>Software developer</p>
            </div>
        </div>
        <div style={cardStyle}>
            <img src="../src/assets/react.svg" alt="user image"></img>
            <div style={{padding:"5px",color:textcolor}}>
                <h4>Aman Raj</h4>
                <p>Software developer</p>
            </div>
        </div>
        <div style={cardStyle}>
            <img src="../src/assets/react.svg" alt="user image"></img>
            <div style={{padding:"5px",color:textcolor}}>
                <h4>Aman Raj</h4>
                <p>Software developer</p>
            </div>
        </div>
        <div style={cardStyle}>
            <img src="../src/assets/react.svg" alt="user image"></img>
            <div style={{padding:"5px",color:textcolor}}>
                <h4>Aman Raj</h4>
                <p>Software developer</p>
            </div>
        </div>
        <div style={cardStyle}>
            <img src="../src/assets/react.svg" alt="user image"></img>
            <div style={{padding:"5px",color:textcolor}}>
                <h4>Aman Raj</h4>
                <p>Software developer</p>
            </div>
        </div>
        <div style={cardStyle}>
            <img src="../src/assets/react.svg" alt="user image"></img>
            <div style={{padding:"5px",color:textcolor}}>
                <h4>Aman Raj</h4>
                <p>Software developer</p>
            </div>
        </div>
        
    </div>
    </>
  );
}
export default Learncss;
