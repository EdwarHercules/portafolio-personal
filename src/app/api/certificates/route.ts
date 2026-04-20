import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    const [certificates, education] = await Promise.all([
      query('SELECT * FROM certificates WHERE is_active = TRUE ORDER BY display_order ASC'),
      query('SELECT * FROM education WHERE is_active = TRUE ORDER BY display_order ASC'),
    ]);
    return NextResponse.json({ certificates, education });
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

export async function POST() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}

export async function PUT() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}

export async function DELETE() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}
