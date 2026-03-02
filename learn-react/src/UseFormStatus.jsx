import { useFormStatus } from "react-dom";

function CustomerForm(){
    const {pending} = useFormStatus();
    console.log(pending);
    return(
        <div>
            <input type="text" placeholder="Enter name"></input>
            <br></br>
            <br></br>
            <button>save</button>
        </div>
    )
  }

function UseFormStatus() {
  const handleSubmit = async() => {
    await new Promise(res=>setTimeout(res,2000));
    console.log('submit');
  };
  
  return (
    <>
    <form action={handleSubmit}>
      <CustomerForm/>
    </form>
    </>
  );
}
export default UseFormStatus;
