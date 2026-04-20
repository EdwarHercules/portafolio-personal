import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAdminSession, isAdminAuthenticated } from '@/lib/auth';

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!isAdminAuthenticated(session)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { category_id, name, icon, level, display_order } = body;

    if (!category_id || !name || !icon || !level) {
      return NextResponse.json({ error: 'category_id, name, icon and level are required' }, { status: 400 });
    }

    const validLevels = ['Advanced', 'Intermediate', 'Beginner'];
    if (!validLevels.includes(level)) {
      return NextResponse.json({ error: 'level must be Advanced, Intermediate, or Beginner' }, { status: 400 });
    }

    const result = await query(
      'INSERT INTO skills (category_id, name, icon, level, display_order) VALUES (?, ?, ?, ?, ?)',
      [category_id, name, icon, level, display_order ?? 0]
    ) as { insertId: number };

    return NextResponse.json({ id: result.insertId, message: 'Created' }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
