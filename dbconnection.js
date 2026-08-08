import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config();

const configOptions = {
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
};

export const dbClient = createClient(configOptions);

console.log("Turso database linked successfully.");