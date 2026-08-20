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

app.get("/parametros/", (req, res) => {
  
  const numero = Number(req.query.numero);
  
  const tabuada = [];

  for (let i = 0; i <= 10; i++) {
    tabuada.push(`${numero} x ${i} = ${numero * i}`);
  }

  res.json({
    message: `Tabuada do ${numero}:`,
    tabuada: tabuada
  });

  // http://localhost:3000/tabuada/?numero=5
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});