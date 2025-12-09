// netlify/functions/submit-contact.ts
import type { Handler } from '@netlify/functions';

export const handler: Handler = async (event) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const data = JSON.parse(event.body || '{}');
    const { 
      name, email, message, services, budget, 
      recaptchaToken, hp_email, ts_start, mode 
    } = data;

    // --- 1. HONEYPOT CHECK ---
    // If the hidden field has any value, it's a bot.
    if (hp_email) {
      console.warn(`Spam detected: Honeypot filled.`);
      // Pretend it worked so the bot thinks it succeeded
      return { statusCode: 200, body: JSON.stringify({ success: true }) };
    }

    // --- 2. TIME CHECK ---
    // If submission is faster than 2 seconds, it's likely a bot.
    const currentTime = Date.now();
    const timeElapsed = currentTime - parseInt(ts_start || '0');
    
    if (timeElapsed < 2000) {
      console.warn(`Spam detected: Submitted too fast (${timeElapsed}ms).`);
      return { statusCode: 400, body: JSON.stringify({ success: false, error: "Too fast" }) };
    }

    // --- 3. RECAPTCHA CHECK ---
    const verifyUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${recaptchaToken}`;
    
    const recaptchaRes = await fetch(verifyUrl, { method: 'POST' });
    const recaptchaJson = await recaptchaRes.json();

    if (!recaptchaJson.success || recaptchaJson.score < 0.5) {
      console.warn(`Spam detected: Low reCAPTCHA score (${recaptchaJson.score}).`);
      return { statusCode: 400, body: JSON.stringify({ success: false, error: "Spam score too low" }) };
    }

    // --- 4. SEND EMAIL VIA EMAILJS API ---
    // We use the REST API here so we don't expose credentials in the frontend
    const emailJsData = {
      service_id: process.env.EMAILJS_SERVICE_ID,
      template_id: mode === 'project' ? process.env.EMAILJS_TEMPLATE_PROJECT : process.env.EMAILJS_TEMPLATE_GENERAL,
      user_id: process.env.EMAILJS_PUBLIC_KEY,
      accessToken: process.env.EMAILJS_PRIVATE_KEY, // Found in EmailJS Account > Security
      template_params: {
        name,
        email,
        message,
        services,
        budget
      }
    };

    const emailRes = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(emailJsData)
    });

    if (!emailRes.ok) {
      throw new Error('Failed to send email via EmailJS');
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
    };

  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false, error: "Internal Server Error" }),
    };
  }
};