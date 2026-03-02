import User from "./User";

function Loop() {
  const userData = [
    {
      name: "Aman",
      age: "25",
      email: "aman@test.com",
      id: 1,
    },
    {
      name: "test",
      age: "26",
      email: "test@test.com",
      id: 2,
    },
    {
      name: "applw",
      age: "27",
      email: "applw@test.com",
      id: 3,
    },
  ];
  return (
    <>
      <h1>show data using Map function</h1>
        
          {userData.map((user) => (
            <div key={user.id}>
              <User data={user} />
            </div>
          ))}
    </>
  );
}
export default Loop;
