import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAdminSession, isAdminAuthenticated } from '@/lib/auth';

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!isAdminAuthenticated(session)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { project_id, url, display_order } = await request.json();
    if (!project_id || !url) {
      return NextResponse.json({ error: 'project_id and url are required' }, { status: 400 });
    }
    const result = await query(
      'INSERT INTO project_images (project_id, url, display_order) VALUES (?, ?, ?)',
      [project_id, url, display_order ?? 0]
    ) as { insertId: number };
    return NextResponse.json({ id: result.insertId }, { status: 201 });
  } catch (err) {
    console.error('[POST /api/admin/project-images]', err);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await getAdminSession();
  if (!isAdminAuthenticated(session)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (body.project_id !== undefined) {
      await query('DELETE FROM project_images WHERE project_id = ?', [body.project_id]);
    } else if (body.id !== undefined) {
      await query('DELETE FROM project_images WHERE id = ?', [body.id]);
    } else {
      return NextResponse.json({ error: 'id or project_id required' }, { status: 400 });
    }
    return NextResponse.json({ message: 'Deleted' });
  } catch (err) {
    console.error('[DELETE /api/admin/project-images]', err);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const session = await getAdminSession();
  if (!isAdminAuthenticated(session)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { images } = await request.json() as { images: { id: number; display_order: number }[] };
    await Promise.all(
      images.map(({ id, display_order }) =>
        query('UPDATE project_images SET display_order = ? WHERE id = ?', [display_order, id])
      )
    );
    return NextResponse.json({ message: 'Updated' });
  } catch (err) {
    console.error('[PUT /api/admin/project-images]', err);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
