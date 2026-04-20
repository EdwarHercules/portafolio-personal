import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAdminSession, isAdminAuthenticated } from '@/lib/auth';

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!isAdminAuthenticated(session)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await request.json();
    const { title, institution, duration, description, link, category, display_order, is_active } = body;

    await query(
      `UPDATE certificates SET title = ?, institution = ?, duration = ?, description = ?,
       link = ?, category = ?, display_order = ?, is_active = ? WHERE id = ?`,
      [title, institution, duration, description, link ?? '', category ?? 'Otro', display_order ?? 0, is_active ?? true, id]
    );

    return NextResponse.json({ message: 'Updated' });
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!isAdminAuthenticated(session)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    await query('DELETE FROM certificates WHERE id = ?', [id]);
    return NextResponse.json({ message: 'Deleted' });
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
