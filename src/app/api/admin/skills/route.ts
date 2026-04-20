import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAdminSession, isAdminAuthenticated } from '@/lib/auth';

export async function GET() {
  const session = await getAdminSession();
  if (!isAdminAuthenticated(session)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const categories = await query(
      'SELECT * FROM skill_categories ORDER BY display_order ASC'
    ) as { id: number; name: string; display_order: number; is_active: boolean }[];

    const result = await Promise.all(
      categories.map(async (cat) => {
        const skills = await query(
          'SELECT * FROM skills WHERE category_id = ? ORDER BY display_order ASC',
          [cat.id]
        );
        return { ...cat, skills };
      })
    );

    return NextResponse.json(result);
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
    const { name, display_order } = body;

    if (!name) {
      return NextResponse.json({ error: 'name is required' }, { status: 400 });
    }

    const result = await query(
      'INSERT INTO skill_categories (name, display_order) VALUES (?, ?)',
      [name, display_order ?? 0]
    ) as { insertId: number };

    return NextResponse.json({ id: result.insertId, message: 'Created' }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
