function FunctionProp({handleClick,name,getUser}) {
  return (
    <>
      <button onClick={()=>handleClick(name)}>click me</button>
      <button onClick={()=>getUser()}>get user</button>
    </>
  );
}
export default FunctionProp;
