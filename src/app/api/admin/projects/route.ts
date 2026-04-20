import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAdminSession, isAdminAuthenticated } from '@/lib/auth';

export async function GET() {
  const session = await getAdminSession();
  if (!isAdminAuthenticated(session)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const projects = await query('SELECT * FROM projects ORDER BY display_order ASC') as Array<Record<string, unknown> & { id: number }>;
    const images = await query('SELECT * FROM project_images ORDER BY project_id, display_order ASC') as Array<{ project_id: number; url: string }>;

    const result = projects.map((p) => ({
      ...p,
      images: images.filter((img) => img.project_id === p.id).map((img) => img.url),
    }));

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
    const { title, description, image, link, technologies, display_order, featured, category } = body;

    if (!title || !description) {
      return NextResponse.json({ error: 'title and description are required' }, { status: 400 });
    }

    const result = await query(
      'INSERT INTO projects (title, description, image, link, technologies, display_order, featured, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, description, image ?? '', link ?? '', JSON.stringify(technologies ?? []), display_order ?? 0, featured ? 1 : 0, category ?? 'Web App']
    ) as { insertId: number };

    return NextResponse.json({ id: result.insertId, message: 'Created' }, { status: 201 });
  } catch (err) {
    console.error('[POST /api/admin/projects]', err);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
