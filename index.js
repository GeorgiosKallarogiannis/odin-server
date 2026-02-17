const http = require("node:http");
const fs = require("node:fs");

const hostname = "localhost";
const port = 8080;

const server = http.createServer((req, res) => {
  let filename = "";
  let status = 200;

  switch (req.url) {
    case "/":
      filename = "index.html";
      break;
    case "/about":
      filename = "about.html";
      break;
    case "/contact":
      filename = "contact.html";
      break;
    default:
      filename = "404.html";
      status = 404;
      break;
  }

  fs.readFile(filename, "utf8", (err, data) => {
    if (err) {
      console.log(err);
      res.end();
    } else {
      res.writeHead(status, { "Content-Type": "text/html" });
      res.end(data);
    }
  });
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
