import React, { useEffect, useState } from "react";

const PAGE_SIZE = 10;

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch API
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(
          "https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json"
        );

        if (!res.ok) throw new Error("API error");

        const data = await res.json();
        setEmployees(data);
      } catch (err) {
        alert("failed to fetch data");
      }
    }

    fetchData();
  }, []);

  const totalPages = Math.ceil(employees.length / PAGE_SIZE);

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const currentData = employees.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  // Handlers
  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Employee Data Table</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
        }}
      >
        <thead style={{ background: "#0f8a6c", color: "#fff" }}>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {currentData.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        <button onClick={handlePrevious}>Previous</button>

        <button
          style={{
            background: "#0f8a6c",
            color: "#fff",
            padding: "5px 10px",
          }}
        >
          {currentPage}
        </button>

        <button onClick={handleNext}>Next</button>
      </div>
    </div>
  );
}