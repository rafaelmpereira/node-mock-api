const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const port = 8080;

app.get("/home", (req, res) => {
  res.send("<h1>Você acessou a home.</h1>");
});

app.get("/api", (req, res) => {
  const matricula = req.query.matricula;

  if (!matricula) {
    return res.status(400).json({
      error: "Parâmetro 'matricula' é obrigatório. Ex: /api?matricula=80202135",
    });
  }

  const filePath = path.join(
    __dirname,
    "..",
    "src",
    "retorno-api",
    "retorno.json"
  );

  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao ler arquivo" });
    }

    try {
      const registros = JSON.parse(data);

      // Filtrar por matrícula
      const filtrados = registros.filter(
        (item) => item.matricula === matricula
      );

      return res.json(filtrados);
    } catch (parseError) {
      console.error(parseError);
      return res.status(500).json({ error: "Erro ao processar JSON" });
    }
  });
});

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
