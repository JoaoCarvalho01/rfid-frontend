import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Armazena a última leitura
let lastRead = null;

// Armazena o histórico (máx 200 registros)
let history = [];

// ROTA TESTE
app.get("/", (req, res) => {
  res.send("Servidor backend do projeto RFID está rodando 🚀");
});

// ROTA: Última leitura
app.get("/api/last", (req, res) => {
  res.json({ last: lastRead });
});

// ROTA: Histórico
app.get("/api/history", (req, res) => {
  res.json({ history });
});

// ROTA: Receber dados do ESP32
app.post("/api/read", (req, res) => {
  const { uid } = req.body;

  if (!uid) {
    return res.status(400).json({ error: "UID ausente" });
  }

  const timestamp = new Date().toLocaleString("pt-BR");

  lastRead = { uid, timestamp };
  history.unshift(lastRead);

  if (history.length > 200) {
    history.pop();
  }

  res.json({ success: true, received: lastRead });
});

// Porta dinâmica (necessário para Render)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
