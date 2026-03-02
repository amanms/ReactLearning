import styled from "styled-components";
import Button from 'react-bootstrap/Button';

/*const Heading = styled.h1`
    color:green;
    border:1px solid black;
    border-radius:4px;
    width:400px;
    margin:20px;
    padding:10px;
    `
    */
const Heading = styled.h1({
  color: "green",
  border: "1px solid black",
  borderRadius: "4px",
  width: "800px",
  margin: "20px",
  padding: "10px",
});

const MyBtn = styled.button`
  color: red;
  width: 130px;
  height: 30px;
  margin: 20px;
`;
function Stylecomponent() {
  return (
    <>
      <Heading>This is styled component 1</Heading>
      <Heading>This is styled component 2</Heading>
      <Heading>This is styled component 3</Heading>
      <MyBtn>click me</MyBtn>
      <MyBtn>Login</MyBtn>
      <MyBtn>Save</MyBtn>
      <MyBtn>cancel</MyBtn>
      <Button variant="primary">Primary</Button>
      
    </>
  );
}
export default Stylecomponent;
