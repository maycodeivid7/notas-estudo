console.log("Hello, World!"); // Execute no terminal com o comando: node index.js

// Para instalar o express, execute o comando: npm install express

// Para iniciar o servidor, execute o comando: node index.js ou npm run dev

import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Olá, Mundo!");
});

app.get("/testejson", (req, res) => {
  res.json({ message: "Olá, Mundo!" });
});

app.get("/parametros/:id", (req, res) => {
  //const { id } = req.params;
  const id = Number(req.params.id); // Acessando o parâmetro de rota "id" da URL http://localhost:3000/parametros/2
  const nome = req.query.nome; // Acessando o parâmetro de consulta "nome" da URL http://localhost:3000/parametros/2?nome=Mayco
  res.json({ message: `Tudo funcionando corretamente! ID: ${id}, Nome: ${nome}`, ID: id, Nome: nome });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});