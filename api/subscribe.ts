import type { VercelRequest, VercelResponse } from '@vercel/node';
import { google } from 'googleapis';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { email } = req.body || {};
  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email)) {
    res.status(400).json({ error: 'Please enter a valid email address' });
    return;
  }

  const credentialsJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;

  if (!credentialsJson || !spreadsheetId) {
    console.error('Missing GOOGLE_SERVICE_ACCOUNT_JSON or GOOGLE_SHEET_ID');
    res.status(500).json({ error: 'Server configuration error' });
    return;
  }

  try {
    const auth = new google.auth.GoogleAuth({
      credentials: JSON.parse(credentialsJson),
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Signups!A1:C1',
      valueInputOption: 'USER_ENTERED',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values: [[email, new Date().toISOString(), req.headers['x-vercel-ip-country'] || '']],
      },
    });

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Google Sheets append error:', err);
    res.status(500).json({ error: 'Failed to save email. Please try again later.' });
  }
}
