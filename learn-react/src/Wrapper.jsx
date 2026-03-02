function Wrapper({ children, color = "red" }) {
  return (
    <div
      style={{
        color: color,
        width: "300px",
        border: "5px solid green",
        margin: "10px",
      }}
    >
      {children}
    </div>
  );
}
export default Wrapper;
