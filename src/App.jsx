import { useEffect, useState } from "react";

function App() {
  const [table, setTable] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(table.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const pagedTable = table.slice(startIndex, endIndex);

  const headerData = ["ID", "Name", "Email", "Role"];
  // const  tablelist = [
  //   {
  //       "id": "1",
  //       "name": "Aaron Miles",
  //       "email": "aaron@mailinator.com",
  //       "role": "member"
  //   },
  //   {
  //       "id": "2",
  //       "name": "Aishwarya Naik",
  //       "email": "aishwarya@mailinator.com",
  //       "role": "member"
  //   },
  //   {
  //       "id": "3",
  //       "name": "Arvind Kumar",
  //       "email": "arvind@mailinator.com",
  //       "role": "admin"
  //   }]

  useEffect(() => {
    fetch(
      "https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json"
    )
      .then((r) => r.json())
      .then((d) => {
        console.log(d);
        setTable(d);
      })
      .catch(error => {
        console.error("Failed to fetch Employee details:", error);
        alert("Failed to fetch data");

      })
  }, []);

  const handlenextPre = (nextpre) => {
    if (currentPage + nextpre >= 1 && currentPage + nextpre <= totalPages) {
      setCurrentPage((prev) => prev + nextpre);
    }
  };

  // table>thead>tr>th*4^^tbody>tr*3>td*4
  return (
    <>
      <div style={{ fontFamily: "Open Sans, sans-serif" }}>
        <h2
          style={{
            fontFamily: "Open Sans, sans-serif",
            fontWeight: "600",
            display: "flex",
            justifyContent: "center",
            textAlign: "left",
          }}
        >
          Employee Data Table{" "}
        </h2>

        <table
          style={{ width: "100%", borderRadius: "8px", textAlign: "left" }}
        >
          <thead>
            <tr key={0}>
              {headerData.map((e, i) => (
                <th
                  key={i}
                  style={{
                    height: "30px",
                    color: "white",
                    backgroundColor: "#009879",
                  }}
                >
                  {e}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pagedTable.map((e, i) => (
              <tr
                style={{
                  backgroundColor: i % 2 === 0 ? "#f8f9fa" : "white",
                  borderBottom: "1px solid #e9ecef",
                }}
                key={e.id}
              >
                <td>{e.id}</td>
                <td>{e.name}</td>
                <td>{e.email}</td>
                <td>{e.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <button
            style={{
              minWidth: "75px",
              height: "35px",
              border: "none",
              margin: "10px",
              padding: "10px",
              backgroundColor: "#009879",
              color: "white",
              alignItems: "center",
            }}
            onClick={() => handlenextPre(-1)}
          >
            Previous
          </button>
          <button
            style={{
              margin: "10px",
              height: "35px",
              padding: "10px",
              border: "none",
              backgroundColor: "#009879",
              color: "white",
              alignItems: "center",
            }}
          >
            {currentPage}
          </button>
          <button
            onClick={() => handlenextPre(1)}
            style={{
              minWidth: "75px",
              height: "35px",
              border: "none",
              backgroundColor: "#009879",
              color: "white",
              alignItems: "center",
            }}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
