import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '100kb' }));
app.use(express.static(path.join(__dirname, 'dist')));

app.post('/api/enquiry', async (req, res) => {
  const { name, email, phone, message, subject } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required.' });
  }

  if (!process.env.SMTP_PASSWORD) {
    console.error('SMTP_PASSWORD is not configured');
    return res.status(503).json({ error: 'Email service is not configured yet.' });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.hostinger.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: String(process.env.SMTP_SECURE || 'true') === 'true',
      auth: {
        user: process.env.SMTP_USER || 'connectme@babloojaiswal.com',
        pass: process.env.SMTP_PASSWORD
      }
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER || 'connectme@babloojaiswal.com',
      to: process.env.ENQUIRY_TO || 'connectme@babloojaiswal.com',
      replyTo: email,
      subject: subject || 'New website enquiry',
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\n${message}`
    });

    return res.json({ ok: true });
  } catch (error) {
    console.error('Enquiry email failed:', error?.message || error);
    return res.status(500).json({ error: 'The enquiry could not be sent. Please try again.' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
