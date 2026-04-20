import { Resend } from 'resend';

interface ContactEmailData {
  name: string;
  email: string;
  message: string;
  projectIdea: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function sendContactEmail(data: ContactEmailData): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error('RESEND_API_KEY no está configurada');
  }

  const resend = new Resend(apiKey);

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: #e2e8f0; padding: 32px; border-radius: 12px;">
      <h2 style="color: #00d4ff; border-bottom: 2px solid #00d4ff; padding-bottom: 12px; margin-top: 0;">
        📨 Nuevo mensaje desde tu portafolio
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
        <tr>
          <td style="padding: 10px 0; font-weight: bold; color: #94a3b8; width: 140px; vertical-align: top;">Nombre:</td>
          <td style="padding: 10px 0; color: #f1f5f9;">${escapeHtml(data.name)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-weight: bold; color: #94a3b8; vertical-align: top;">Email:</td>
          <td style="padding: 10px 0;">
            <a href="mailto:${escapeHtml(data.email)}" style="color: #00d4ff;">${escapeHtml(data.email)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-weight: bold; color: #94a3b8; vertical-align: top;">Mensaje:</td>
          <td style="padding: 10px 0; color: #f1f5f9; white-space: pre-line;">${escapeHtml(data.message)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-weight: bold; color: #94a3b8; vertical-align: top;">Idea de proyecto:</td>
          <td style="padding: 10px 0; color: #f1f5f9; white-space: pre-line;">${escapeHtml(data.projectIdea)}</td>
        </tr>
      </table>
      <p style="margin-top: 24px; color: #64748b; font-size: 12px;">
        Enviado desde el formulario de contacto de edwarhercules.site
      </p>
    </div>
  `;

  const { error } = await resend.emails.send({
    from: 'Portfolio <onboarding@resend.dev>',
    to: 'eduarhercules1999@gmail.com',
    replyTo: data.email,
    subject: `[Portfolio] Nuevo contacto de ${data.name}`,
    html,
  });

  if (error) {
    throw new Error(`Resend error: ${error.message}`);
  }
}
