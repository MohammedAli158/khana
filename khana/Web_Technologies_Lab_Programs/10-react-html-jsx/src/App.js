// Program 10: show the difference between raw HTML and JSX in React.

import React from "react";

function App() {
  // An HTML string. React will not run tags inside a normal string,
  // so we pass it via dangerouslySetInnerHTML to render it as real HTML.
  const htmlText = {
    __html: "<h2>HTML content rendered using dangerouslySetInnerHTML</h2><p>This is an HTML string.</p>"
  };

  return (
    <main className="panel">
      <h1>Rendering HTML and JSX using React</h1>

      {/* Render the raw HTML string. */}
      <section dangerouslySetInnerHTML={htmlText} />

      <hr />

      {/* Everything below is JSX: HTML-like tags written directly in JavaScript. */}
      <h2>JSX Content</h2>
      <p>This paragraph is written directly using JSX syntax.</p>
      <ul>
        <li>JSX element one</li>
        <li>JSX element two</li>
        <li>JSX element three</li>
      </ul>
    </main>
  );
}

export default App;
