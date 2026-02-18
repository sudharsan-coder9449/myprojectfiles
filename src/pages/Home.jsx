import React, { useEffect, useState } from "react";

const Home = ({ user }) => {
  const today = new Date().toLocaleDateString();
  const [attendance, setAttendance] = useState({});

  const students = [
    { id: "S101", name: "Sudhan" },
    { id: "S102", name: "Ananth" },
    { id: "S103", name: "Gowtham" },
    { id: "S104", name: "Suriya" },
    { id: "S105", name: "Rasul" },
    { id: "S106", name: "Regunath" },
  ];

  /* 🔹 Load today attendance */
  useEffect(() => {
    const db = JSON.parse(localStorage.getItem("attendanceDB")) || {};
    if (db[today]) {
      setAttendance(db[today]);
    }
  }, [today]);

  /* 🔹 Mark + save */
  const markStatus = (id, status) => {
    const updated = { ...attendance, [id]: status };
    setAttendance(updated);

    const db = JSON.parse(localStorage.getItem("attendanceDB")) || {};
    db[today] = updated;
    localStorage.setItem("attendanceDB", JSON.stringify(db));
  };

  /* 🔹 Summary */
  const presentCount = Object.values(attendance).filter(v => v === "P").length;
  const absentCount = Object.values(attendance).filter(v => v === "A").length;

  return (
    <div className="home-wrapper">
      <div className="home-card">

        <h2>Hello, {user.name}</h2>
        <p className="date-text">Date : {today}</p>

        {/* SUMMARY */}
        <div className="summary-row">
          <div className="summary-box total">
            Total Students
            <strong>{students.length}</strong>
          </div>

          <div className="summary-box present">
            Present
            <strong>{presentCount}</strong>
          </div>

          <div className="summary-box absent">
            Absent
            <strong>{absentCount}</strong>
          </div>
        </div>

        {/* TABLE */}
        <table className="att-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Attendance</th>
            </tr>
          </thead>

          <tbody>
            {students.map(stu => (
              <tr key={stu.id}>
                <td>{stu.id}</td>
                <td>{stu.name}</td>
                <td>
                  <button
                    className={`att-btn att-present ${
                      attendance[stu.id] === "P" ? "active" : ""
                    }`}
                    onClick={() => markStatus(stu.id, "P")}
                  >
                    Present
                  </button>

                  <button
                    className={`att-btn att-absent ${
                      attendance[stu.id] === "A" ? "active" : ""
                    }`}
                    onClick={() => markStatus(stu.id, "A")}
                  >
                    Absent
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
};

export default Home;
