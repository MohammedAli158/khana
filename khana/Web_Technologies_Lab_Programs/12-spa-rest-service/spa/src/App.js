// Program 12 (frontend): a Single Page App that loads data from the REST service.

import React, { useEffect, useState } from "react";

function App() {
  // Which resource is selected, the data we got, plus loading/error flags.
  const [resource, setResource] = useState("students");
  const [records, setRecords] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // useEffect runs whenever "resource" changes, so the page never reloads.
  useEffect(() => {
    let active = true; // avoids updating state after the component is gone
    setLoading(true);
    setError("");

    fetch(`http://localhost:8080/${resource}`)
      .then(response => {
        if (!response.ok) throw new Error("REST request failed");
        return response.json();
      })
      .then(data => { if (active) setRecords(data); })
      .catch(() => {
        if (active) setError("Unable to load data. Check that the REST service is running.");
      })
      .finally(() => { if (active) setLoading(false); });

    return () => { active = false; }; // cleanup
  }, [resource]);

  return (
    <main className="panel">
      <h1>Single Page Application using REST Service</h1>

      {/* Changing this dropdown swaps the data without a page reload. */}
      <label htmlFor="resource">Choose resource:</label>
      <select id="resource" value={resource} onChange={event => setResource(event.target.value)}>
        <option value="students">Students</option>
        <option value="imarks">Internal Marks</option>
        <option value="emarks">External Marks</option>
      </select>

      {loading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}

      {/* Show the JSON nicely formatted. */}
      {!loading && !error && <pre>{JSON.stringify(records, null, 2)}</pre>}
    </main>
  );
}

export default App;
