const http = require('http');

http.createServer((req, res) => {
    res.end("Hello Node.js");
}).listen(5000);

console.log("Server running at http://localhost:5000/");