// Program 7: use Node.js built-in modules: http, os, fs, path.

// Load the built-in modules (no npm install needed).
const http = require("http");
const os = require("os");
const fs = require("fs");
const path = require("path");

// path.join builds a safe file path for the "data" folder.
const dataFolder = path.join(__dirname, "data");
const sampleFile = path.join(dataFolder, "sample.txt");

// fs.mkdirSync creates the folder if it does not exist yet.
fs.mkdirSync(dataFolder, { recursive: true });

// fs.writeFileSync writes a string to a file (sync = waits until done).
fs.writeFileSync(sampleFile, "PLACEHOLDER_INITIAL_CONTENT", "utf8");

// fs.readFileSync reads the file back.
const fileContent = fs.readFileSync(sampleFile, "utf8");

// fs.open -> fs.write -> fs.close: create a new file the async way.
const newFile = path.join(dataFolder, "created.txt");
fs.open(newFile, "w", (err, fd) => {
  if (err) return console.error(err);
  fs.write(fd, "PLACEHOLDER_WRITTEN_CONTENT", (err) => {
    if (err) console.error(err);
    fs.close(fd, () => {});
  });
});

// fs.appendFile adds text to the end of a file.
fs.appendFile(sampleFile, "\nPLACEHOLDER_APPENDED_CONTENT", (err) => {
  if (err) console.error(err);
});

// fs.rename renames a file (run after 100 ms so the file exists by then).
setTimeout(() => {
  fs.rename(newFile, path.join(dataFolder, "renamed.txt"), (err) => {
    if (err && err.code !== "ENOENT") console.error(err);
  });
}, 100);

// http.createServer makes a small web server.
const server = http.createServer((request, response) => {
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.write("<h1>Node.js Built-in Modules</h1>");

  // os module gives information about the machine.
  response.write("<p>Platform: " + os.platform() + "</p>");
  response.write("<p>Architecture: " + os.arch() + "</p>");
  response.write("<p>Hostname: " + os.hostname() + "</p>");
  response.write("<p>Operating system: " + os.type() + "</p>");

  // Show the file content we read earlier.
  response.write("<p>File content read synchronously: " + fileContent + "</p>");
  response.end("<p>File operations: open, write, append and rename are demonstrated.</p>");
});

// Listen on port 8080.
server.listen(8080, () => console.log("Server running at http://localhost:8080"));
