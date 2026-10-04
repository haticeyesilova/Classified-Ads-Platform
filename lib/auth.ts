// lib/auth.ts — demo auth: gerçek login eklenene kadar sabit kullanıcı.
import type { NextRequest } from "next/server";
import { query } from "./db";

export async function getUserId(_req?: NextRequest): Promise<number> {
  const id = Number(process.env.DEMO_USER_ID ?? 1);
  // kullanıcının varlığını garantile
  const { rows } = await query("SELECT id FROM users WHERE id = $1", [id]);
  if (rows.length > 0) return id;
  await query(
    "INSERT INTO users (id, name, email) VALUES ($1, 'Demo Kullanıcı', 'demo@ilanpazari.com') ON CONFLICT (id) DO NOTHING",
    [id]
  );
  return id;
}
