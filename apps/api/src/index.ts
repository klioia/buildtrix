import "dotenv/config";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { dashboardRouter } from "./routes/dashboard.js";
import { healthRouter } from "./routes/health.js";
import { generationsRouter } from "./routes/generations.js";
import { errorHandler } from "./middleware/error-handler.js";

const app = express();
const port = Number(process.env.API_PORT ?? 3333);

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.get("/", (_req, res) => {
  res.json({ ok: true, service: "BUILDTRIX API", version: "0.1.0" });
});

app.use("/api", healthRouter);
app.use("/api", dashboardRouter);
app.use("/api", generationsRouter);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`[buildtrix-api] listening on http://localhost:${port}`);
});

