import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [rows] = await pool.query(
    "SELECT * FROM timeline"
  );

  return NextResponse.json({
    success: true,
    message: "Timeline fetched successfully",
    payload: rows,
  });
}

export async function POST(req) {
  try {
    const body = await req.json();

    const [result] = await pool.execute(
      `INSERT INTO timeline (title, subtitle, category, status, date, description)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        body.title || null,
        body.subtitle || null,
        body.category || null,
        body.status || null,
        body.date || null,
        body.description || null,
      ]
    );

    return NextResponse.json({ success: true, id: result.insertId }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}