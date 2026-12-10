import { defineHandler, HTTPError } from "nitro";

export default defineHandler(() => {
  const inviteUrl = process.env.NITRO_WHATSAPP_GROUP_URL;
  if (!inviteUrl?.startsWith("https://chat.whatsapp.com/")) {
    throw new HTTPError({
      status: 503,
      message: "O grupo do WhatsApp está temporariamente indisponível.",
    });
  }
  return Response.redirect(inviteUrl, 302);
});
