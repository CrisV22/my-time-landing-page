import { defineHandler } from "nitro";
import { createError, readBody } from "nitro/h3";
import nodemailer from "nodemailer";
import { sql } from "../../utils/db";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default defineHandler(async (event) => {
  const body = await readBody<{ email?: string }>(event);
  const email = body?.email?.trim().toLowerCase();
  if (!email || email.length > 254 || !emailPattern.test(email)) {
    throw createError({ statusCode: 400, statusMessage: "Digite um e-mail válido." });
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
  if (!gmailUser || !gmailAppPassword) {
    throw createError({ statusCode: 503, statusMessage: "O cadastro está temporariamente indisponível." });
  }

  const rows = await sql`INSERT INTO waitlist_signups (email) VALUES (${email}) ON CONFLICT (email) DO UPDATE SET email = EXCLUDED.email RETURNING confirmation_sent_at`;
  if (rows[0]?.confirmation_sent_at) return { ok: true, alreadyRegistered: true };

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: gmailUser, pass: gmailAppPassword },
  });

  try {
    await transporter.sendMail({
      from: `MyTime <${gmailUser}>`,
      to: email,
      subject: "Você está na lista beta do MyTime!",
      html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:32px;color:#203246"><div style="font-size:25px;font-weight:bold;color:#568bb3">◷ MyTime</div><h1 style="font-size:28px;margin:28px 0 12px">Seu tempo, do seu jeito.</h1><p style="font-size:16px;line-height:1.7;color:#687b8b">Sua inscrição para o beta fechado foi confirmada. Você está na lista de espera para conhecer uma forma mais leve e flexível de planejar sua rotina.</p><div style="margin:26px 0;padding:18px 20px;border-radius:16px;background:#eaf5ef"><strong>Seu lugar de Membro Fundador está reservado.</strong><p style="margin-bottom:0;color:#557365">Avisaremos por aqui quando o MyTime estiver pronto para você.</p></div><p style="font-size:13px;color:#82919c">Obrigado por fazer parte do começo.<br/>Equipe MyTime</p></div>`,
    });
  } catch (error) {
    console.error("Gmail SMTP email delivery failed", error);
    throw createError({ statusCode: 502, statusMessage: "Não foi possível enviar a confirmação. Tente novamente." });
  }

  await sql`UPDATE waitlist_signups SET confirmation_sent_at = NOW() WHERE email = ${email}`;
  return { ok: true, alreadyRegistered: false };
});
