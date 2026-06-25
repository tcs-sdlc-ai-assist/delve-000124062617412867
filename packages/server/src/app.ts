import express from "express";
import cors from "cors";
import helmet from "helmet";
import config from "./config";
import { rateLimiter } from "./middleware/rateLimiter";
import { registerRoutes } from "./routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(helmet());
app.use(cors({ origin: config.corsOrigin, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(rateLimiter);

registerRoutes(app);

app.use(errorHandler);

export default app;
