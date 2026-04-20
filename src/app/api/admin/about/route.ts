import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAdminSession, isAdminAuthenticated } from '@/lib/auth';

export async function GET() {
  const session = await getAdminSession();
  if (!isAdminAuthenticated(session)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const about = await query('SELECT * FROM about_content WHERE is_active = TRUE ORDER BY paragraph_index ASC');
    return NextResponse.json(about);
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
    const { paragraph_index, content } = body;

    if (content === undefined || paragraph_index === undefined) {
      return NextResponse.json({ error: 'paragraph_index and content are required' }, { status: 400 });
    }

    const result = await query(
      'INSERT INTO about_content (paragraph_index, content) VALUES (?, ?)',
      [paragraph_index, content]
    ) as { insertId: number };

    return NextResponse.json({ id: result.insertId, message: 'Created' }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const session = await getAdminSession();
  if (!isAdminAuthenticated(session)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, content } = body;

    if (!id || content === undefined) {
      return NextResponse.json({ error: 'id and content are required' }, { status: 400 });
    }

    await query('UPDATE about_content SET content = ? WHERE id = ?', [content, id]);
    return NextResponse.json({ message: 'Updated' });
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
