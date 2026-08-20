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
  
  const num1 = Number(req.query.num1);
  const num2 = Number(req.query.num2);
  const num3 = Number(req.query.num3);
  const num4 = Number(req.query.num4);
  const num5 = Number(req.query.num5);

  const resultado = (num1 + num2 + num3 + num4 + num5) / 5;

  res.json({ message: `Você informou os números ${num1}, ${num2}, ${num3}, ${num4} e ${num5}. O resultado da média é: ${resultado}`, Num1: num1, Num2: num2, Num3: num3, Num4: num4, Num5: num5, Resultado: resultado });

  //http://localhost:3000/parametros/?num1=10&num2=20&num3=30&num4=40&num5=50
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});