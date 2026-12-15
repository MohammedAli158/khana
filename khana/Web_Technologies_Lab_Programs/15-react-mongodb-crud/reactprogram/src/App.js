// Program 15 (frontend): insert, update and delete MongoDB records through the REST service.

import React, { useCallback, useEffect, useState } from "react";

const API = "http://localhost:8080";

function App() {
  // State for the record list and the form fields.
  const [records, setRecords] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(""); // empty = insert mode, set = update mode
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  // Load all records from the backend.
  const loadRecords = useCallback(() => {
    fetch(`${API}/retrieve`)
      .then(response => {
        if (!response.ok) throw new Error("Unable to retrieve records");
        return response.json();
      })
      .then(setRecords)
      .catch(() => setMessage("Could not load records. Check the backend and database configuration."));
  }, []);

  // Load once when the page opens.
  useEffect(() => { loadRecords(); }, [loadRecords]);

  // Insert a new record, or update the one being edited.
  async function saveRecord(event) {
    event.preventDefault();
    try {
      let response;

      if (editingId) {
        // UPDATE: send JSON to /update/:id
        response = await fetch(`${API}/update/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, description })
        });
      } else {
        // INSERT: send form data (supports the optional file) to /insert
        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        if (file) formData.append("file", file);
        response = await fetch(`${API}/insert`, { method: "POST", body: formData });
      }

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Operation failed");

      setMessage(result.message || "Operation completed.");
      // Clear the form.
      setTitle(""); setDescription(""); setEditingId(""); setFile(null);
      loadRecords();
    } catch (error) {
      setMessage(error.message);
    }
  }

  // Put a record's values into the form so the user can edit it.
  function beginEdit(record) {
    setEditingId(record._id);
    setTitle(record.title || "");
    setDescription(record.description || "");
  }

  // Delete a record by id.
  async function deleteRecord(id) {
    try {
      const response = await fetch(`${API}/delete/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Delete failed");
      setMessage(result.message);
      loadRecords();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="panel">
      <h1>MongoDB Insert, Update and Delete</h1>

      <form onSubmit={saveRecord}>
        <div>
          <label htmlFor="title">Title:</label>
          <input id="title" value={title} onChange={event => setTitle(event.target.value)} placeholder="PLACEHOLDER_TITLE" required />
        </div>
        <div>
          <label htmlFor="description">Description:</label>
          <input id="description" value={description} onChange={event => setDescription(event.target.value)} placeholder="PLACEHOLDER_DESCRIPTION" required />
        </div>

        {/* The file field is only shown in insert mode. */}
        {!editingId && (
          <div>
            <label htmlFor="file">Optional file:</label>
            <input id="file" type="file" onChange={event => setFile(event.target.files[0] || null)} />
          </div>
        )}

        <button type="submit">{editingId ? "Update record" : "Insert record"}</button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(""); setTitle(""); setDescription(""); }}>
            Cancel edit
          </button>
        )}
      </form>

      <p role="status">{message}</p>

      <h2>Stored Records</h2>
      {records.map(record => (
        <article key={record._id} style={{ borderTop: "1px solid #ccd", padding: "10px 0" }}>
          <strong>{record.title}</strong>
          <p>{record.description}</p>
          <button onClick={() => beginEdit(record)}>Edit</button>
          <button onClick={() => deleteRecord(record._id)}>Delete</button>
        </article>
      ))}
    </main>
  );
}

export default App;
