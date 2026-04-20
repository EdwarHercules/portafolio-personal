import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db';
import { sendContactEmail } from '../../lib/email';

interface ContactBody {
  name: string;
  email: string;
  message: string;
  projectIdea: string;
}

interface ContactResponse {
  message: string;
  id?: number;
}

interface InsertResult {
  insertId: number;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ContactResponse>
): Promise<void> {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, email, message, projectIdea } = req.body as ContactBody;

  if (!name || !email || !message || !projectIdea) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  // Save to DB
  let insertId: number | undefined;
  try {
    const result = await query<InsertResult>(
      `INSERT INTO contacts (name, email, message, projectIdea, createdAt)
      VALUES (?, ?, ?, ?, CONVERT_TZ(NOW(), '+00:00', '-06:00'))`,
      [name, email, message, projectIdea]
    );
    insertId = result.insertId;
  } catch (error) {
    console.error('DB insert failed:', error);
    // Continue even if DB fails — still attempt email
  }

  // Send email notification
  try {
    await sendContactEmail({ name, email, message, projectIdea });
  } catch (error) {
    console.error('Email send failed:', error);
    // Don't fail the request if email fails — message is already saved in DB
  }

  return res.status(200).json({ message: 'Form submitted successfully', id: insertId });
}
