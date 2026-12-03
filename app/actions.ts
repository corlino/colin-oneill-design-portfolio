"use server";

import { Resend } from "resend";

export type ContactState = { success?: boolean; message?: string };

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function submitContactForm(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const honeypot = String(formData.get("company") ?? "");

  // Bots fill every field, including the hidden one. Pretend it worked.
  if (honeypot) return { success: true, message: "Thanks! I'll get back to you soon." };

  if (!name || !email || !message) {
    return { success: false, message: "Please fill in every field." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length > 5000 || name.length > 200) {
    return { success: false, message: "Please check your details and try again." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return { success: false, message: "Messaging is temporarily unavailable. Please reach out on LinkedIn." };
  }

  try {
    await new Resend(apiKey).emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [to],
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      html: `
        <p><strong>Name:</strong> ${escape(name)}</p>
        <p><strong>Email:</strong> ${escape(email)}</p>
        <p><strong>Message:</strong><br>${escape(message).replace(/\n/g, "<br>")}</p>
      `,
    });
    return { success: true, message: "Thanks for your message! I'll get back to you soon." };
  } catch (error) {
    console.error("Contact form: Resend error", error);
    return { success: false, message: "Something went wrong sending your message. Please try again later." };
  }
}
