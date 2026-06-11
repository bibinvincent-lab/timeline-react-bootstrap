// /home/kba/Documents/Projects/timeline-react-bootstrap/src/app/api/timeline/route.js
import data from '@/data/timeline.json';
import { NextResponse } from 'next/server';

export async function GET() {
return NextResponse.json({
  success: true,
  message: "Timeline fetched successfully",
  payload: data,
});
}

