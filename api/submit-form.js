export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const email = String(body.email || '').trim();
    const message = String(body.message || '').trim();

    if (!name || (!phone && !email)) {
      return res.status(400).json({ error: 'Please provide your name and a phone number or email.' });
    }

    // Optional webhook forward if configured in Vercel environment variables
    const webhookUrl = process.env.FORM_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          site: 'cromptonbrothers.com',
          submittedAt: new Date().toISOString(),
          name,
          phone,
          email,
          vehicle: String(body.vehicle || '').trim(),
          service: String(body.service || '').trim(),
          message,
          pageUrl: String(body.pageUrl || '').trim(),
        }),
      });
    }

    return res.status(200).json({ ok: true, message: 'Inquiry received.' });
  } catch (err) {
    return res.status(500).json({ error: 'Unable to process form submission.' });
  }
}
