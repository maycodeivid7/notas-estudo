console.log("Hello, World!"); // Execute no terminal com o comando: node index.js

// Para instalar o express, execute o comando: npm install express

// Para iniciar o servidor, execute o comando: node index.js ou npm run dev

// No arquivo package.json, na seção dependencies, no express, altere a versão para "5.2.1" e remova o símbolo "^" antes do número da versão, para que o express seja instalado na versão exata especificada.

import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Olá, Mundo!");
});

app.get("/testejson", (req, res) => {
  res.json({ message: "Olá, Mundo!" });
});

app.get("/parametros/:num2", (req, res) => {
  //const { id } = req.params;
  //const id = Number(req.params.id); // Acessando o parâmetro de rota "id" da URL http://localhost:3000/parametros/2
  //const nome = req.query.nome; // Acessando o parâmetro de consulta "nome" da URL http://localhost:3000/parametros/2?nome=Mayco
  //res.json({ message: `Tudo funcionando corretamente! ID: ${id}, Nome: ${nome}`, ID: id, Nome: nome });

  const num1 = Number(req.query.num1);
  const num2 = Number(req.params.num2);
  const resultado = num1 + num2;
  res.json({ message: `O resultado da soma é: ${resultado}` });

  // http://localhost:3000/parametros/2?num1=10
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});