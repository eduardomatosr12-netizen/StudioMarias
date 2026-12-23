// Netlify Function: book.js
// This function receives a POST request with { name, whatsapp },
// validates the data, and sends a WhatsApp confirmation via Twilio.

exports.handler = async (event, context) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' })
    };
  }

  let body;
  try {
    body = JSON.parse(event.body);
  } catch (e) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Invalid JSON payload' })
    };
  }

  const { name, whatsapp } = body;

  // Basic validation
  if (!name || !whatsapp) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Name and WhatsApp number are required' })
    };
  }

  // WhatsApp number format validation
  const whatsappRegex = /^\+?\d{10,15}$/;
  if (!whatsappRegex.test(whatsapp)) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Invalid WhatsApp number format' })
    };
  }

  // Sanitize inputs (front‑end already does, but double‑check)
  const safeName = name.trim();
  const safeWhatsapp = whatsapp.trim();

  // Twilio credentials – set these as environment variables in Netlify dashboard
  const accountSid = process.env.TWILIO_SID;
  const authToken = process.env.TWILIO_TOKEN;
  const fromNumber = process.env.TWILIO_FROM; // e.g. whatsapp:+1234567890

  if (!accountSid || !authToken || !fromNumber) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Server misconfiguration: missing Twilio env vars' })
    };
  }

  const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;

  const formData = new URLSearchParams();
  formData.append('From', fromNumber);
  formData.append('To', `whatsapp:${safeWhatsapp}`);
  // You can customize the message body; here's a simple confirmation:
  formData.append('Body', `Olá ${safeName}, sua reserva foi confirmada.`);

  try {
    const response = await fetch(twilioUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString('base64')}`
      },
      body: formData
    });

    const result = await response.json();

    if (response.ok) {
      return {
        statusCode: 200,
        body: JSON.stringify({ status: 'success', message: 'Confirmation sent' })
      };
    } else {
      return {
        statusCode: response.status,
        body: JSON.stringify({ status: 'error', message: result.message || 'Twilio error' })
      };
    }
  } catch (err) {
    console.error('Twilio request failed:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to send WhatsApp message' })
    };
  }
};