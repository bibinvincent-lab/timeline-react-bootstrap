import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const { id } = await params;

  const [rows] = await pool.query(
    "SELECT * FROM timeline WHERE id = ?",
    [id]
  );

  if (rows.length === 0) {
    return NextResponse.json(
      {
        success: false,
        message: "Event not found",
        payload: null,
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Timeline event fetched successfully",
    payload: rows[0],
  });
}