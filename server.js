import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = Number(process.env.PORT || 3000);
const ENQUIRY_EMAIL = 'connectme@babloojaiswal.com';
const isProd = process.env.NODE_ENV === 'production';

app.use(express.json({ limit: '100kb' }));

app.post('/api/enquiry', async (req, res) => {
  const { name, email, phone, message, subject } = req.body || {};
  const recipient = (process.env.ENQUIRY_TO || ENQUIRY_EMAIL).trim();

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const smtpPassword = process.env.SMTP_PASSWORD?.trim();
  if (!smtpPassword || smtpPassword === 'SET_IN_HOSTINGER_ENVIRONMENT_VARIABLES') {
    return res.status(503).json({
      code: 'SMTP_NOT_CONFIGURED',
      to: recipient,
      error: `Direct email delivery is not configured yet. Please send your enquiry to ${recipient}.`,
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.hostinger.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: String(process.env.SMTP_SECURE || 'true') === 'true',
      auth: {
        user: process.env.SMTP_USER || ENQUIRY_EMAIL,
        pass: smtpPassword,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER || ENQUIRY_EMAIL,
      to: recipient,
      replyTo: String(email).trim(),
      subject: String(subject || 'New website enquiry').trim(),
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\n${message}`,
    });

    return res.json({ ok: true, to: recipient });
  } catch (error) {
    console.error('Enquiry email failed:', error?.message || error);
    return res.status(500).json({
      to: recipient,
      error: `The enquiry could not be delivered automatically right now. Please send it directly to ${recipient}.`,
    });
  }
});

async function startServer() {
  const distDir = path.join(__dirname, 'dist');
  const distIndex = path.join(distDir, 'index.html');

  if (isProd && fs.existsSync(distIndex)) {
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      const reqPath = (req.path || '/').toLowerCase();
      const isConsultingRoute =
        reqPath.startsWith('/consulting') ||
        reqPath.startsWith('/ai-data-consulting') ||
        reqPath.startsWith('/business-intelligence');

      if (!isConsultingRoute) {
        return res.sendFile(distIndex);
      }

      try {
        let html = fs.readFileSync(distIndex, 'utf8');
        const isBiRoute =
          reqPath.includes('business-intelligence') || reqPath.endsWith('/bi');
        const title = isBiRoute
          ? 'Business Intelligence Consulting — Global DataOps & Delivery Consulting'
          : 'Global DataOps & Delivery Consulting — Babloo Jaiswal';
        const description =
          'AI Data Labeling, 2D/3D/4D Computer Vision, 3D HD Mapping, HITL workflows, and Power BI, Tableau & Looker consulting under one practice.';
        const bannerPath =
          '/assets/aistudio/Gemini_Generated_Image_b9f967fa6c157025_be50b585.png';
        const origin = `${req.protocol}://${req.get('host')}`;
        const absoluteBanner = `${origin}${bannerPath}`;

        html = html
          .replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
          .replace(
            /(<meta\s+name="description"\s+content=")[^"]*(")/i,
            `$1${description}$2`
          )
          .replace(
            /(<meta\s+property="og:title"\s+content=")[^"]*(")/i,
            `$1${title}$2`
          )
          .replace(
            /(<meta\s+property="og:description"\s+content=")[^"]*(")/i,
            `$1${description}$2`
          )
          .replace(
            /(<meta\s+property="og:image"\s+content=")[^"]*(")/i,
            `$1${absoluteBanner}$2`
          )
          .replace(
            /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/i,
            `$1${title}$2`
          )
          .replace(
            /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/i,
            `$1${description}$2`
          )
          .replace(
            /(<meta\s+name="twitter:image"\s+content=")[^"]*(")/i,
            `$1${absoluteBanner}$2`
          );

        return res.type('html').send(html);
      } catch {
        return res.sendFile(distIndex);
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
