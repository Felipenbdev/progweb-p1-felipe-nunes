
import express from "express";
import cors from "cors";
import clientesRoutes from "./routes/clientes.js";
import contasRoutes from "./routes/contas.js";
import { logger } from "./middleware/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

// CORS: permite acesso do frontend da S4
app.use(cors({
  origin: ["http://localhost:5500", "http://127.0.0.1:5500"],
}));

app.use(express.json());

app.use(logger);

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/clientes", clientesRoutes);
app.use("/contas", contasRoutes);

app.use(errorHandler);

export default app;
