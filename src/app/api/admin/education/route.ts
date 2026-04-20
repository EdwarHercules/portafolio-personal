import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAdminSession, isAdminAuthenticated } from '@/lib/auth';

export async function GET() {
  const session = await getAdminSession();
  if (!isAdminAuthenticated(session)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const education = await query('SELECT * FROM education ORDER BY display_order ASC');
    return NextResponse.json(education);
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!isAdminAuthenticated(session)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { title, institution, duration, description, certificate_link, display_order } = body;

    if (!title || !institution || !duration || !description) {
      return NextResponse.json({ error: 'title, institution, duration and description are required' }, { status: 400 });
    }

    const result = await query(
      'INSERT INTO education (title, institution, duration, description, certificate_link, display_order) VALUES (?, ?, ?, ?, ?, ?)',
      [title, institution, duration, description, certificate_link ?? '', display_order ?? 0]
    ) as { insertId: number };

    return NextResponse.json({ id: result.insertId, message: 'Created' }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
