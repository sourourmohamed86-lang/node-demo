const http = require("http");
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.end("Hello depuis Node.js sur ma PaaS privee !");
}).listen(port);
