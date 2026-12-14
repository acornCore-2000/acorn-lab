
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
      "https://acorn-lab-frontend-git-main-anapplebeing-5578.vercel.app",
      "https://acorn-lab-frontend-nund6h2c1-anapplebeing-5578.vercel.app",
    ],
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
