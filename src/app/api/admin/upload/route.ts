import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession, isAdminAuthenticated } from '@/lib/auth';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// La extensión sale del tipo permitido, nunca del nombre que manda el cliente:
// un "x.html" declarado como image/png se serviría como HTML desde /uploads.
const ALLOWED_TYPES: Record<string, string> = {
  'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png',
  'image/webp': 'webp', 'image/gif': 'gif', 'application/pdf': 'pdf',
};
const MAX_SIZE_MB = 20;

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!isAdminAuthenticated(session)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (!Object.hasOwn(ALLOWED_TYPES, file.type)) {
      return NextResponse.json({ error: 'Only JPG, PNG, WEBP, GIF and PDF are allowed' }, { status: 400 });
    }

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      return NextResponse.json({ error: `Max file size is ${MAX_SIZE_MB}MB` }, { status: 400 });
    }

    const ext = ALLOWED_TYPES[file.type];
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');

    await mkdir(uploadsDir, { recursive: true });

    const bytes = await file.arrayBuffer();
    await writeFile(path.join(uploadsDir, filename), Buffer.from(bytes));

    return NextResponse.json({ url: `/uploads/${filename}` }, { status: 201 });
  } catch (err) {
    console.error('[POST /api/admin/upload]', err);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
