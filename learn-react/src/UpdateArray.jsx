import { useState } from "react";

function UpdateArrayFromInput() {
  const [users, setUsers] = useState([
    { id: 1, name: "Aman" },
    { id: 2, name: "Ravi" }
  ]);

  const handleChange = (id, value) => {
    setUsers(prev =>
      prev.map(user =>
        user.id === id
          ? { ...user, name: value }
          : user
      )
    );
  };

  return (
    <>
      {users.map(user => (
        <div key={user.id}>
          <input
            type="text"
            value={user.name}
            onChange={(e) => handleChange(user.id, e.target.value)}
          />
        </div>
      ))}

      <h3>Updated Data:</h3>
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </>
  );
}

export default UpdateArrayFromInput;
