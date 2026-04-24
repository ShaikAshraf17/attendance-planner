import React, { useState, useEffect } from "react";

function App() {

  const [subjects, setSubjects] = useState([]);

  const [form, setForm] = useState({
    name: "",
    total: "",
    attended: ""
  });

  // 🔹 Load data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("subjects");
    if (saved) {
      setSubjects(JSON.parse(saved));
    }
  }, []);

  // 🔹 Save data to localStorage
  useEffect(() => {
    localStorage.setItem("subjects", JSON.stringify(subjects));
  }, [subjects]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addSubject = () => {
    if (!form.name || !form.total || !form.attended) {
      alert("Please fill all fields");
      return;
    }

    setSubjects([...subjects, form]);
    setForm({ name: "", total: "", attended: "" });
  };

  const deleteSubject = (index) => {
    const updated = subjects.filter((_, i) => i !== index);
    setSubjects(updated);
  };

  const calculateBunks = (A, T) => {
    let x = 0;
    while ((A / (T + x)) >= 0.75) {
      x++;
    }
    return x - 1 < 0 ? 0 : x - 1;
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Smart Attendance Planner</h1>

      {/* INPUT SECTION */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="name"
          placeholder="Subject Name"
          value={form.name}
          onChange={handleChange}
          style={{ margin: "5px", padding: "5px" }}
        />

        <input
          type="number"
          name="total"
          placeholder="Total Classes"
          value={form.total}
          onChange={handleChange}
          style={{ margin: "5px", padding: "5px" }}
        />

        <input
          type="number"
          name="attended"
          placeholder="Attended Classes"
          value={form.attended}
          onChange={handleChange}
          style={{ margin: "5px", padding: "5px" }}
        />

        <button onClick={addSubject} style={{ padding: "6px 12px" }}>
          Add Subject
        </button>
      </div>

      {/* EMPTY MESSAGE */}
      {subjects.length === 0 && (
        <p>No subjects added yet</p>
      )}

      {/* SUBJECT LIST */}
      {subjects.map((sub, index) => {
        const A = Number(sub.attended);
        const T = Number(sub.total);
        const percentage = T === 0 ? 0 : (A / T) * 100;

        const isSafe = percentage >= 75;

        return (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              margin: "10px auto",
              padding: "10px",
              width: "300px",
              borderRadius: "10px",
              backgroundColor: isSafe ? "#d4edda" : "#f8d7da"
            }}
          >
            <h3>{sub.name}</h3>

            <p>
              Attendance:{" "}
              <b style={{ color: isSafe ? "green" : "red" }}>
                {percentage.toFixed(2)}%
              </b>
            </p>

            <p>Bunks Left: {calculateBunks(A, T)}</p>

            {!isSafe && (
              <p style={{ color: "red" }}>
                ⚠️ Low Attendance!
              </p>
            )}

            <button
              onClick={() => deleteSubject(index)}
              style={{ marginTop: "5px" }}
            >
              ❌ Delete
            </button>
          </div>
        );
      })}

    </div>
  );
}

export default App;