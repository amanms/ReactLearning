import { useState } from "react";

function Input() {
  const [gender, setGender] = useState("male");
  const [city, setCity] = useState("");
  return (
    <>
      <h1>Radio Button</h1>
      <h2>Select gender</h2>
      <br></br>
      <input
        type="radio"
        name="gender"
        id="male"
        value="male"
        onChange={(event) => setGender(event.target.value)}
        checked={gender == "male"}
      ></input>
      <label htmlFor="male">Male</label>
      <input
        type="radio"
        name="gender"
        id="female"
        value="female"
        onChange={(event) => setGender(event.target.value)}
        checked={gender == "female"}
      ></input>
      <label htmlFor="female">Female</label>
      <br></br>
      <br></br>
      <h3>Selected gender : {gender}</h3>

      <h1>Select dropdown</h1>
      <select
        defaultValue={""}
        onChange={(event) => setCity(event.target.value)}
      >
        <option value="">Select city</option>
        <option value="noida">Noida</option>
        <option value="gurgaon">Gurgaon</option>
        <option value="delhi">Delhi</option>
      </select>
      <h3>selected dropdown:{city}</h3>
    </>
  );
}
export default Input;
