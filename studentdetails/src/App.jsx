"use client";

export default function StudentDetails() {
  const student = {
    name: "Ravi Kumar",
    rollNumber: "21CS1005",
    department: "Computer Science",
    image: "/student.jpx"
  };

  return (
    <div style={{ 
      width: "350px",
      margin: "0 auto",
      textAlign: "center",
      border: "1px solid #ccc",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0px 0px 10px rgba(0,0,0,0.1)"
    }}>
      
      {/* Student Image */}
      <img
        src={student.image}
        alt="Student Photo"
        style={{
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          marginBottom: "15px"
        }}
      />

      {/* Student Details */}
      <h2>{student.name}</h2>
      <p><strong>Roll Number:</strong> {student.rollNumber}</p>
      <p><strong>Department:</strong> {student.department}</p>
    </div>
  );
}

