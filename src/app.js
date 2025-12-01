import express from "express";
import deviceRoutes from "./routes/devices.routes.js";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cors from "cors";
import morgan from "morgan";
import { errorHandler } from "./middlewares/errorHandler.js";

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200, // 200 req / 15min por IP
  standardHeaders: true,
  legacyHeaders: false,
});

const app = express();
app.use(helmet());
app.use(express.json());
app.use(limiter);
app.use(morgan("dev"));
app.use(cors({
  origin: ["http://localhost:5173"], // front-end
  methods: ["GET", "POST", "PATCH"],
}));
app.use(errorHandler);

app.use("/api/devices", deviceRoutes);

export default app;
