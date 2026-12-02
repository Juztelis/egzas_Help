import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
function Skelbimai() {
  const navigate = useNavigate();
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState("");
  const [klausimai, setKlausimai] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const LogOut = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  const resetForm = () => {
    setEditId(null);
    setQuestion("");
    setStatus("");
  };

  const handleEdit = (item) => {
    setEditId(item._id);
    setQuestion(item.question);
    setStatus(item.status);
  };

  const updateBtn = async (token, payload) => {
    try {
      const res = await fetch(`http://localhost:5000/api/skelbimas/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Update failed");

      setKlausimai((prev) =>
        prev.map((item) =>
          item._id === editId ? { ...item, ...payload } : item,
        ),
      );
      resetForm();
      alert("Updated successfully");
    } catch (err) {
      alert("Couldnt update the post");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    const payload = {
      question,
      status
    };

    if (!question || !status) {
      alert("Please fill in all fields");
      return;
    }

    if (editId) {
      await updateBtn(token, payload);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/createQuestion", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      alert("Added successfully");
    } catch (err) {
      alert("Failed to add");
    }
  };

  const getInfo = async (p) => {
    const token = localStorage.getItem("token");

    try {
      fetch("http://localhost:5000/api/question", {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.length > 0 && data !== "") {
            setKlausimai(data);
          } else {
            alert("No data found");
          }
        });
    } catch (err) {
      alert("Failed to get info");
    }
  };

  const deleteBtn = async (id) => {
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`http://localhost:5000/api/deleteQuestion/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      setKlausimai((prev) => prev.filter((item) => item._id !== id));
      if (editId === id) resetForm();
    } catch (err) {
      alert("Couldnt delete the post");
    }
  };

  return (
    <div>
      <button onClick={LogOut}>Log out</button>
      <h1>Klausimai</h1>
      <form onSubmit={(e) => e.preventDefault()}>
        <label>Ivesk savo klausima</label>
        <br></br>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Tavo klausimas"
        ></textarea>
        <br></br>
        <label>Statusas</label>
        <br></br>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value=''>Pasirink statusa:</option>
          <option value="Pateiktas">Pateiktas</option>
          <option value="Svarstomas">Svarstomas</option>
          <option value="Issprestas">Issprestas</option>
        </select>
        <br></br>
        <button type="submit" onClick={handleSubmit}>
          {editId ? "Update" : "Add"}
        </button>
        {editId && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>
      <button onClick={getInfo}>Display data</button>
      {klausimai.map((item, index) => (
        <div key={index}>
          <p>Question: {item.question}</p>
          <p>Status: {item.status}</p>
          <p>Posted by: {item._id}</p>
          <button type="button" onClick={() => handleEdit(item)}>
            Edit
          </button>
          <button type="button" onClick={() => deleteBtn(item._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
export default Skelbimai;