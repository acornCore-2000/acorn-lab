import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { Pool } from "pg";
import helmet from "helmet";

const app = express();

app.set("trust proxy", 1);

app.use(
  cors({
    origin:"https://acorn-lab-frontend.vercel.app",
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
