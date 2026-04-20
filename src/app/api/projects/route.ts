import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

interface ProjectRow {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string | null;
  technologies: string;
  display_order: number;
  is_active: number | boolean;
  featured: number | boolean;
  category: string | null;
}

interface ImageRow {
  id: number;
  project_id: number;
  url: string;
  display_order: number;
}

export async function GET() {
  try {
    const rows = await query<ProjectRow[]>(
      'SELECT * FROM projects WHERE is_active = 1 ORDER BY display_order ASC'
    );
    const images = await query<ImageRow[]>(
      'SELECT * FROM project_images ORDER BY project_id, display_order ASC'
    );

    const projects = rows.map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description,
      image: row.image,
      link: row.link ?? '',
      technologies:
        typeof row.technologies === 'string'
          ? JSON.parse(row.technologies)
          : row.technologies,
      display_order: row.display_order,
      featured: row.featured === 1 || row.featured === true,
      category: row.category ?? 'Web App',
      images: images
        .filter((img) => img.project_id === row.id)
        .map((img) => img.url),
    }));

    return NextResponse.json(projects);
  } catch (err) {
    console.error('[GET /api/projects]', err);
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
