import { useState, useRef } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import User, { Student } from "./User";
import Wrapper from "./Wrapper";
import Checkboxes from "./Checkboxes";
import Input from "./Input";
import Loop from "./Loop";
import Nestloop from "./Nestloop";
import Useffect from "./Useffect";
import Learncss from "./Learncss";
import "./css/style.css";
import Externalcss from "./Externalcss";
import Stylecomponent from "./Stylecomponent";
import UseRef from "./Useref";
import Uncontrolled from "./Uncontrolled";
import FunctionProp from "./Function";
import ForwardRef from "./ForwardRef";
import UseFormStatus from "./UseFormStatus";
import UseTransition from "./UseTransition";
import Derived from "./Derived";
import Parent from "./Parent";
import UpdateObject from "./UpdateObject";
import UpdateArrayFromInput from "./UpdateArray";
import UseActionhook from "./UseActionhook";
import CollegeContext from "./CollegeContext";
import { SubjectVal } from "./ContextData";
import WrapperContext from "./WrapperContext";
import SimpleRouter from "./SimpleRouter";
import { Navigate, Route, Routes } from "react-router";
import Header from "./Header";
import PageNotFound from "./PageNotFound";
import CollegeRoute from "./ColllegeRoute";
import StudentRout from "./StudentRout";
import DepartmentRout from "./DepartmentRoute";
import DetailRout from "./DetailRoute";
import UserRoute from "./UserRoute";
import UserDetailRoute from "./UserDetailRoute";
import FetchGetApi from "./FetchGetApi";
//import "./App.css";

function App() {
  const [flag, setFalg] = useState(false);
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  const userName = "Aman";

  const userObj = {
    name: "Aman Raj",
    age: "27",
    email: "aman@test.com",
  };

  const handleClick = (name) => {
    alert(name);
  };

  const getUser = () => {
    alert("get user clicked");
  };

  const userInput = useRef();

  const handleInput = () => {
    userInput.current.value = 1000;
    userInput.current.color = "green";
    userInput.current.focus();
  };

  return (
    //conditional rendering

    /*<button onClick={() => setFalg(!flag)}>Hide/show</button>
      {flag ? <h1>Aman</h1> : "No Name"}
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Set Counter</button>
      {count == 0 ? (
        <h1>Counter 0</h1>
      ) : count == 1 ? (
        <h1>counter 1</h1>
      ) : (
        "Other value"
      {name && <Student student={name} />}
      <button onClick={() => setName("Bhaskar")}>Show Student</button>
      <Wrapper color="orange">
        <h1>Hello Everyone</h1>
      </Wrapper>
      <Wrapper>
        <h1>Hello Aman</h1>
      </Wrapper>
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter your name"
      ></input>
      <h1>{name}</h1>
      <button onClick={() => setName("")}>clear</button>
      <h1>Handle Checkboxes in React</h1>
      <Checkboxes />
      <h1>Handle Radio and dropdown</h1>
      <Input />
      <Nestloop/>
      <Learncss/>
      <h1 className="heading">Learn different types of CSS in React</h1>
      <div>
        <Stylecomponent/>
      </div>
      <UseRef/>
      <Uncontrolled/>

      <FunctionProp handleClick={handleClick} name="Aman" getUser={getUser} />
      <FunctionProp handleClick={handleClick} name="Anil" getUser={getUser} />
      <FunctionProp handleClick={handleClick} name="test" getUser={getUser} />

      <ForwardRef ref={userInput}/>
      <button onClick={handleInput}>change Input</button>
      <UseFormStatus/>
      <UseTransition/>
      <Derived/>
      <Parent/>
      <UpdateObject/>
      <UpdateArrayFromInput/>
      <UseActionhook/>
      <WrapperContext/>
      <SimpleRouter/>
      )}*/
    <>
      {/*<Header />*/}
      <Routes>
        <Route element={<Header/>}>
          <Route path="/" element={<h1>Home</h1>}></Route>
          <Route path="/login" element={<h1>Login</h1>}></Route>
          <Route path="/contact" element={<h1>Contact</h1>}></Route>
          <Route path="/user" element={<UserRoute/>}></Route>
          <Route path="/user/:id" element={<UserDetailRoute/>}></Route>
        </Route>
        <Route path="/college" element={<CollegeRoute/>}>
          <Route index element={<StudentRout/>}/>
          <Route path="department" element={<DepartmentRout/>}/>
          <Route path="detail" element={<DetailRout/>}/>
        </Route>
        <Route path="/*" element={<PageNotFound/>}></Route>
        {/*<Route path="/*" element={<Navigate to ="/login"/>}></Route>*/}
      </Routes>
      <FetchGetApi/>
    </>
  );
}

export default App;
