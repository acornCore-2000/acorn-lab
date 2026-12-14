
import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { Pool } from "pg";
import helmet from "helmet";

const app = express();

app.use(
  cors({
    origin: [
      "https://acorn-lab-frontend.vercel.app",
      "https://acorn-lab-frontend-383z42dox-anapplebeing-5578.vercel.app",
      process.env.FRONTEND_URL,
    ].filter(Boolean),
    credentials: true,
  }),
);

app.use(helmet());

export const myDB = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: true,
  },
});

app.use(express.json());
app.use(cookieParser());

export { app };
