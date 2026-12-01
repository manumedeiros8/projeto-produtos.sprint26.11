import express from "express";
import produtoRoutes from "./routes/produtoRoutes.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static("views"));

app.use("/produtos", produtoRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});