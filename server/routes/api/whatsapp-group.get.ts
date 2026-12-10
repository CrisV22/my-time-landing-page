import { defineHandler } from "nitro";
import { createError, sendRedirect } from "nitro/h3";

export default defineHandler((event) => {
  const inviteUrl = process.env.NITRO_WHATSAPP_GROUP_URL;
  if (!inviteUrl || !inviteUrl.startsWith("https://chat.whatsapp.com/")) {
    throw createError({ statusCode: 503, statusMessage: "O grupo do WhatsApp está temporariamente indisponível." });
  }
  return sendRedirect(event, inviteUrl, 302);
});
