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
    const { title, description, image, link, technologies, display_order, is_active, featured, category } = body;

    await query(
      `UPDATE projects SET title = ?, description = ?, image = ?, link = ?,
       technologies = ?, display_order = ?, is_active = ?, featured = ?, category = ? WHERE id = ?`,
      [title, description, image, link ?? '', JSON.stringify(technologies ?? []), display_order ?? 0, is_active ?? true, featured ? 1 : 0, category ?? 'Web App', id]
    );

    return NextResponse.json({ message: 'Updated' });
  } catch (err) {
    console.error('[PUT /api/admin/projects/:id]', err);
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
    await query('DELETE FROM projects WHERE id = ?', [id]);
    return NextResponse.json({ message: 'Deleted' });
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
