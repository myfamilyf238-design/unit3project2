const http = require("http");
const fs = require("fs");

const html = fs.readFileSync("./Templates/index.html", "utf-8");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(html);
});

server.listen(8000, "127.0.0.1", () => {
    console.log("Server running at http://127.0.0.1:8000");
});