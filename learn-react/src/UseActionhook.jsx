import { Fragment, useActionState } from "react";
function UseActionhook() {
  const handleSubmit = async (previousData, formData) => {
    let name = formData.get("name");
    let password = formData.get("password");
    console.log("submit called", name, password);
    await new Promise((res) => setTimeout(res, 2000));

    if (name && password) {
      return { message: "Data submitted", name, password };
    } else {
      return { error: "Enter name and password", name, password };
    }
  };
  const [data, action, pending] = useActionState(handleSubmit, {
    name: "",
    password: "",
    message: "",
    error: "",
  });

  return (
    <Fragment>
      <div>UseActionState in React</div>
      <form action={action}>
        <input
          type="text"
          value={data?.name}
          placeholder="Enter user"
          name="name"
        ></input>
        <br></br>
        <br></br>
        <input
          type="text"
          value={data?.password}
          placeholder="Enter password"
          name="password"
        ></input>
        <br></br>
        <br></br>
        <button>{pending ? "submitting..." : "Save details"}</button>
      </form>
      <div>User data</div>
      {data?.error && <span style={{ color: "red" }}>{data.error}</span>}
      {data?.message && <span style={{ color: "green" }}>{data.message}</span>}
      <h3>user name {data?.name}</h3>
    </Fragment>
  );
}
export default UseActionhook;
