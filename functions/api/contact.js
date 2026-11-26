const json = (payload, status = 200) =>
  new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });

const cleanText = (value, maxLength = 500) =>
  String(value || "")
    .replace(/[<>{}[\]]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);

const escapeHtml = (value) =>
  String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const buildEmailTemplate = ({ name, email, phone, subject, message }) => `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <style>
      body{font-family:Arial,sans-serif;background:#f8fafc;margin:0;padding:20px;color:#0f172a}
      .container{max-width:640px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 18px 40px rgba(15,23,42,.08)}
      .header{padding:28px 32px;background:#00133f;color:#fff}
      .header h1{margin:0;font-size:22px}
      .header p{margin:8px 0 0;color:#cbd5e1;font-size:14px}
      .content{padding:28px 32px}
      .field{margin-bottom:18px}
      .label{display:block;margin-bottom:6px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#64748b}
      .value{padding:12px 14px;border:1px solid #e2e8f0;border-radius:10px;background:#f8fafc;font-size:15px;line-height:1.55;color:#0f172a}
      .footer{padding:18px 32px;border-top:1px solid #e2e8f0;background:#f8fafc;color:#64748b;font-size:12px}
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <h1>Nueva solicitud de contacto - Taller Alpha</h1>
        <p>Mensaje enviado desde la página de contacto del sitio web.</p>
      </div>
      <div class="content">
        <div class="field"><span class="label">Nombre</span><div class="value">${escapeHtml(name)}</div></div>
        <div class="field"><span class="label">Correo</span><div class="value">${escapeHtml(email)}</div></div>
        <div class="field"><span class="label">WhatsApp</span><div class="value">${escapeHtml(phone || "No indicado")}</div></div>
        <div class="field"><span class="label">Asunto</span><div class="value">${escapeHtml(subject)}</div></div>
        <div class="field"><span class="label">Mensaje</span><div class="value" style="white-space:pre-wrap;">${escapeHtml(message || "Sin mensaje adicional")}</div></div>
      </div>
      <div class="footer">Taller Alpha ${new Date().getFullYear()}</div>
    </div>
  </body>
</html>`;

const validateTurnstile = async ({ token, secret, remoteip }) => {
  const formData = new FormData();
  formData.append("secret", secret);
  formData.append("response", token);
  if (remoteip) formData.append("remoteip", remoteip);
  if (crypto.randomUUID) formData.append("idempotency_key", crypto.randomUUID());

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: formData
  });

  if (!response.ok) {
    return { success: false, "error-codes": ["siteverify-unavailable"] };
  }

  return response.json();
};

export async function onRequestPost({ request, env }) {
  const formData = await request.formData();
  const honeypot = cleanText(formData.get("_honey"), 120);

  if (honeypot) {
    return json({ ok: true });
  }

  const secret = env.TURNSTILE_SECRET || env.TURNSTILE_SECRET_KEY;
  const token = cleanText(formData.get("cf-turnstile-response"), 2048);

  if (!secret) {
    return json({ ok: false, message: "La verificación anti-spam no está configurada en el servidor." }, 500);
  }

  if (!token) {
    return json({ ok: false, message: "Completa la verificación anti-spam para enviar tu solicitud." }, 400);
  }

  const remoteip =
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For") ||
    "";

  const turnstile = await validateTurnstile({ token, secret, remoteip });

  if (!turnstile.success) {
    return json({ ok: false, message: "No pudimos validar la verificación anti-spam. Intenta nuevamente." }, 400);
  }

  if (turnstile.action && turnstile.action !== "contact") {
    return json({ ok: false, message: "La verificación anti-spam no corresponde a este formulario." }, 400);
  }

  const allowedHostnames = cleanText(env.TURNSTILE_ALLOWED_HOSTNAMES, 500)
    .split(",")
    .map((hostname) => hostname.trim())
    .filter(Boolean);

  if (allowedHostnames.length > 0 && turnstile.hostname && !allowedHostnames.includes(turnstile.hostname)) {
    return json({ ok: false, message: "La verificación anti-spam no corresponde a este dominio." }, 400);
  }

  const name = cleanText(formData.get("name"), 120);
  const email = cleanText(formData.get("email"), 120);
  const phone = cleanText(formData.get("phone"), 80);
  const subject = cleanText(formData.get("subject"), 120);
  const message = cleanText(formData.get("message"), 1200);

  if (name.length < 3 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject) {
    return json({ ok: false, message: "Revisa nombre, correo y asunto antes de enviar." }, 400);
  }

  const contactApi = env.CONTACT_API_URL || env.PUBLIC_CONTACT_API || env.PUBLIC_GENERIC_MAIL_API;

  if (!contactApi) {
    return json({ ok: false, message: "El endpoint de contacto no está configurado." }, 500);
  }

  const params = new URLSearchParams();
  params.append("name", name);
  params.append("email", email);
  params.append("phone", phone);
  params.append("subject", subject);
  params.append("message", message);
  params.append("html_template", buildEmailTemplate({ name, email, phone, subject, message }));

  const mailResponse = await fetch(`${contactApi}?${params.toString()}`, {
    method: "POST"
  });

  if (!mailResponse.ok) {
    return json({ ok: false, message: "No pudimos enviar tu solicitud en este momento. Escríbenos por WhatsApp y te ayudamos." }, 502);
  }

  return json({ ok: true });
}

export function onRequest() {
  return json({ ok: false, message: "Método no permitido." }, 405);
}
