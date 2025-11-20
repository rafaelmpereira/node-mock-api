const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  if (req.url === "/home") {
    res.writeHead(200, { "Content-Type": "text/html" });
    return res.end("<h1>Você acessou a home.</h1>");
  }

  if (req.url === "/api") {
    const filePath = path.join(
      __dirname,
      "..",
      "src",
      "retorno-api",
      "retorno.json"
    );
    console.log("Lendo arquivo em:", filePath);

    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) {
        console.error(err);
        res.writeHead(500, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ error: "Erro ao ler arquivo" }));
      }

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(data);
    });
  }
});

server.listen(8080, () => console.log("Servidor rodando na porta 3000"));
