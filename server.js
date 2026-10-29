const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" };

http
  .createServer((req, res) => {
    const url = req.url.split("?")[0];

    if (url === "/api/orders") {
      const orders = fs.readFileSync(path.join(__dirname, "data", "orders.json"));
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(orders);
    }

    let file;
    if (url === "/") file = path.join(__dirname, "public", "index.html");
    else if (url.startsWith("/src/")) file = path.join(__dirname, url);
    else file = path.join(__dirname, "public", url);

    if (!file.startsWith(__dirname) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404);
      return res.end("Not found");
    }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "text/plain" });
    fs.createReadStream(file).pipe(res);
  })
  .listen(PORT, () => console.log(`OrderDesk dashboard running at http://localhost:${PORT}`));
