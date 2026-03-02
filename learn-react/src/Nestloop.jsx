import College from "./College";

function Nestloop() {
  const collegeData = [
    {
      name: "IIT",
      city: "Delhi",
      website: "iit.com",
      student: [
        {
          name: "Aman",
          age: "24",
          email: "aman@gmail.com",
        }
      ],
    },
    {
      name: "NIT",
      city: "Kolkata",
      website: "nit.com",
      student: [
        {
          name: "Aishani",
          age: "25",
          email: "aishi@gmail.com",
        }
      ],
    },
  ];
  return (
    <>
      {collegeData.map((college, index) => (
        <div key={index}>
          <College college={college} />
        </div>
      ))}
    </>
  );
}
export default Nestloop;
