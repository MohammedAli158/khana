const http = require("http");
const os = require("os");
const fs = require("fs");
const path = require("path");

const dataDirectory = path.join(__dirname, "data");
const filePath = path.join(dataDirectory, "sample.txt");
fs.mkdirSync(dataDirectory, { recursive: true });

const initialContent = "PLACEHOLDER_INITIAL_CONTENT";
fs.writeFileSync(filePath, initialContent, "utf8");
const syncContent = fs.readFileSync(filePath, "utf8");

const createdFile = path.join(dataDirectory, "created.txt");
fs.open(createdFile, "w", (openError, fd) => {
  if (openError) return console.error(openError);
  fs.write(fd, "PLACEHOLDER_WRITTEN_CONTENT", (writeError) => {
    if (writeError) console.error(writeError);
    fs.close(fd, () => {});
  });
});

fs.appendFile(filePath, "\nPLACEHOLDER_APPENDED_CONTENT", (appendError) => {
  if (appendError) console.error(appendError);
});

const renamedFile = path.join(dataDirectory, "renamed.txt");
setTimeout(() => {
  fs.rename(createdFile, renamedFile, (renameError) => {
    if (renameError && renameError.code !== "ENOENT") console.error(renameError);
  });
}, 100);

const server = http.createServer((request, response) => {
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.write("<h1>Node.js Built-in Modules</h1>");
  response.write("<p>Platform: " + os.platform() + "</p>");
  response.write("<p>Architecture: " + os.arch() + "</p>");
  response.write("<p>Hostname: " + os.hostname() + "</p>");
  response.write("<p>Operating system: " + os.type() + "</p>");
  response.write("<p>File content read synchronously: " + syncContent + "</p>");
  response.end("<p>File operations: open, write, append and rename are demonstrated.</p>");
});

server.listen(8080, () => console.log("Server running at http://localhost:8080"));
