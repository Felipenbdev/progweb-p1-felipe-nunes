import express from "express";
import cors from "cors";
import { logger } from "./middleware/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import tutoresRoutes from "./routes/tutores.js";
import petsRoutes from "./routes/pets.js";

const app = express();

const origens = (process.env.CORS_ORIGIN
  ?? "http://localhost:5500,http://127.0.0.1:5500").split(",");
app.use(cors({ origin: origens }));

app.use(express.json());
app.use(logger);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/tutores", tutoresRoutes);
app.use("/pets", petsRoutes);

app.use(errorHandler);

export default app;
