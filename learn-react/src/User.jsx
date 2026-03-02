function User({ data }) {
  return (
    <>
      <div
        style={{
          border: "1px solid black",
          margin:"10px",
          borderRadius:"5px",
          width:"400px"
        }}
      >
        <h1>Name <span style={{color:"Green"}}>{data.name}</span></h1>
        <h1>Age <span style={{color:"Green"}}>{data.age}</span></h1>
        <h1>Email <span style={{color:"Green"}}>{data.email}</span></h1>
      </div>
    </>
  );
}
export default User;

export function Student({ name = "New Student" }) {
  return (
    <div>
      <h1>Student Name : {name}</h1>
    </div>
  );
}
