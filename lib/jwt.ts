// src/lib/jwt.ts
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "changeme"; // metti una secret forte nel .env

// Tipo del payload che vuoi memorizzare nel token
export interface TokenPayload {
  id: number;
  email: string;
  username?: string;
  role?: string;
}

// Verifica un token e ritorna il payload decodificato
export function verifyToken(token: string): TokenPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;
    return decoded;
  } catch (err) {
    console.error("JWT verify failed:", err);
    return null;
  }
}
