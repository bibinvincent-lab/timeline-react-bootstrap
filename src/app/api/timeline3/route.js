import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
	try {
		const [rows] = await pool.query("SELECT * FROM timeline");

		return NextResponse.json({
			success: true,
			message: "Timeline fetched successfully",
			payload: rows,
		});
	} catch (err) {
		console.error(err);
		return NextResponse.json({ success: false, message: err.message }, { status: 500 });
	}
}

