import { useState } from "react";

function Checkboxes() {
  const [value, setValue] = useState([]);
  function handleChange(event) {
    console.log(event.target.value, event.target.checked);
    if (event.target.checked) {
      setValue([...value, event.target.value]);
    } else {
      setValue([...value.filter((item) => item != event.target.value)]);
    }
  }
  return (
    <>
      <h4>select your skill</h4>
      <input
        onChange={handleChange}
        type="checkbox"
        id="php"
        value="php"
      ></input>
      <label htmlFor="php">Php</label>
      <br />
      <input
        onChange={handleChange}
        type="checkbox"
        id="java"
        value="java"
      ></input>
      <label htmlFor="java">java</label>
      <br />
      <input
        onChange={handleChange}
        type="checkbox"
        id="css"
        value="css"
      ></input>
      <label htmlFor="css">css</label>
      <br />
      <input
        onChange={handleChange}
        type="checkbox"
        id="html"
        value="html"
      ></input>
      <label htmlFor="html">html</label>
      <h2>{value.toString()}</h2>
    </>
  );
}

export default Checkboxes;
