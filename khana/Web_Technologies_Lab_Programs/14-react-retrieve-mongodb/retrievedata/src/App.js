import React, { useEffect, useState } from "react";

function App() {
  const [records, setRecords] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("http://localhost:8080/retrieve")
      .then(response => { if (!response.ok) throw new Error("Request failed"); return response.json(); })
      .then(setRecords)
      .catch(() => setError("Could not retrieve records. Check the REST service and MongoDB configuration."));
  }, []);
  return <main className="panel">
    <h1>Retrieve Data from MongoDB</h1>
    {error && <p role="alert">{error}</p>}
    {!error && <pre>{JSON.stringify(records, null, 2)}</pre>}
  </main>;
}
export default App;
