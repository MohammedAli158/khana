import React from "react";

function App() {
  const htmlContent = { __html: "<h2>HTML content rendered using dangerouslySetInnerHTML</h2><p>This is an HTML string.</p>" };
  return (
    <main className="panel">
      <h1>Rendering HTML and JSX using React</h1>
      <section dangerouslySetInnerHTML={htmlContent} />
      <hr />
      <h2>JSX Content</h2>
      <p>This paragraph is written directly using JSX syntax.</p>
      <ul><li>JSX element one</li><li>JSX element two</li><li>JSX element three</li></ul>
    </main>
  );
}
export default App;
