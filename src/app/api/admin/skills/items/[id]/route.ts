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
    const { category_id, name, icon, level, display_order, is_active } = body;

    const validLevels = ['Advanced', 'Intermediate', 'Beginner'];
    if (level && !validLevels.includes(level)) {
      return NextResponse.json({ error: 'level must be Advanced, Intermediate, or Beginner' }, { status: 400 });
    }

    await query(
      `UPDATE skills SET category_id = ?, name = ?, icon = ?, level = ?,
       display_order = ?, is_active = ? WHERE id = ?`,
      [category_id, name, icon, level, display_order ?? 0, is_active ?? true, id]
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
    await query('DELETE FROM skills WHERE id = ?', [id]);
    return NextResponse.json({ message: 'Deleted' });
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
