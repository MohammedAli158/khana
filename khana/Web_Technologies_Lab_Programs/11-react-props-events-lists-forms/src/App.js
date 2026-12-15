// Program 11: React props, events, lists and forms (all in one component).

import React, { useState } from "react";

// A reusable component. It receives "props" (title, description) from its parent.
function WelcomeCard({ title, description }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  );
}

function App() {
  // State = values that can change and re-render the UI.
  const [items, setItems] = useState(["PLACEHOLDER_ITEM_1", "PLACEHOLDER_ITEM_2", "PLACEHOLDER_ITEM_3"]);
  const [entry, setEntry] = useState("");
  const [selected, setSelected] = useState("PLACEHOLDER_OPTION_1");
  const [message, setMessage] = useState("");

  // Form submit event: add the typed item to the list.
  function addItem(event) {
    event.preventDefault(); // stop page reload
    if (!entry.trim()) {
      setMessage("Enter a value before adding.");
      return;
    }
    setItems(previous => [...previous, entry.trim()]); // copy + append
    setEntry("");
    setMessage("Item added.");
  }

  return (
    <main>
      <h1>React Props, Events, Lists and Forms</h1>

      {/* Props: pass values into the WelcomeCard component. */}
      <WelcomeCard
        title="PLACEHOLDER_TITLE"
        description="This component receives values through props."
      />

      <section className="panel">
        <h2>List</h2>

        {/* Lists: turn the items array into <li> elements with .map(). */}
        <ul>
          {items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
        </ul>

        {/* Form: onSubmit calls addItem. The input is controlled by state. */}
        <form onSubmit={addItem}>
          <label htmlFor="newItem">New item:</label>
          <input
            id="newItem"
            value={entry}
            onChange={event => setEntry(event.target.value)}
            placeholder="PLACEHOLDER_ITEM"
          />
          <button type="submit">Add item</button>
        </form>
        <p>{message}</p>
      </section>

      <section className="panel">
        <h2>Select Form</h2>

        {/* A dropdown whose value is stored in state. */}
        <select value={selected} onChange={event => setSelected(event.target.value)}>
          <option>PLACEHOLDER_OPTION_1</option>
          <option>PLACEHOLDER_OPTION_2</option>
        </select>

        <p>Selected value: {selected}</p>
        <button onClick={() => setMessage(`Selected: ${selected}`)}>Show selection</button>
      </section>
    </main>
  );
}

export default App;
