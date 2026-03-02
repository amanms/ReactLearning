import Students from "./Students";

function College({ college }) {
  return (
    <div style={{
        background: "#CCC",
        borderBottom: "2px solid black",
        width: "500px"
    }}>
      <h1>Name: {college.name}</h1>
      <ul>
        <li>
          <h3>city : {college.city}</h3>
        </li>
        <li>
          <h3>website: {college.website}</h3>
        </li>
        <li>
          <Students student={college.student} />
        </li>
      </ul>
    </div>
  );
}
export default College;
