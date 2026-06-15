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

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const body = await req.json();

    await pool.execute(
      `UPDATE timeline
       SET title=?, subtitle=?, category=?, status=?, description=?
       WHERE id=?`,
      [
        body.title,
        body.subtitle,
        body.category,
        body.status,
        body.description,
        id,
      ]
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id } = await params;
    await pool.execute("DELETE FROM timeline WHERE id=?", [id]);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}