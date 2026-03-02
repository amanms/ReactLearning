function Students({ student }) {
  return (
  <div>
    <h3>Students</h3>
    {student.map((item,index)=>(
      <ul key={index}>
          <li>Name:{item.name}</li>
          <li>Age:{item.age}</li>
          <li>Email:{item.email}</li>
      </ul>
    ))}
  </div>
  );
}
export default Students;
