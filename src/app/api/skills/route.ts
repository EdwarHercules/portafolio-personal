import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    const categories = await query(
      'SELECT * FROM skill_categories WHERE is_active = TRUE ORDER BY display_order ASC'
    ) as { id: number; name: string; display_order: number; is_active: boolean }[];

    const result = await Promise.all(
      categories.map(async (cat) => {
        const skills = await query(
          'SELECT * FROM skills WHERE category_id = ? AND is_active = TRUE ORDER BY display_order ASC',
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

export async function POST() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}

export async function PUT() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}

export async function DELETE() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}
