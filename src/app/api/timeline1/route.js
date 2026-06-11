import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [rows] = await pool.query(
    "SELECT * FROM timeline ORDER BY date ASC"
  );

  return NextResponse.json({
    success: true,
    message: "Timeline fetched successfully",
    payload: rows,
  });
}