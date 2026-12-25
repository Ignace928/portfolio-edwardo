"use server";

import { contactSchema } from "@/lib/contact";
import { CONTACT_SUCCESS_DELAY_MS } from "@/core/constants";

interface ActionState {
  success?: boolean;
  error?: string;
  message?: string;
  detail?: Record<string, string>;
}

/**
 * Send email using Resend (primary) with nodemailer fallback
 */
async function sendWithResend(
  to: string,
  subject: string,
  html: string,
  from: string
): Promise<{ success: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { success: false, error: "RESEND_API_KEY not configured" };
  }

  try {
    const { Resend } = await import("resend");
    const client = new Resend(apiKey);
    
    const result = await client.emails.send({
      from,
      to,
      subject,
      html,
    });

    if (result.error) {
      return { success: false, error: result.error.message };
    }
    return { success: true };
  } catch (error) {
    return { success: false, error: `Resend error: ${error}` };
  }
}

/**
 * Send email using nodemailer (fallback)
 */
async function sendWithNodemailer(
  to: string,
  subject: string,
  html: string,
  from: string
): Promise<{ success: boolean; error?: string }> {
  const nodemailer = (await import("nodemailer")).default;

  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass) {
    return { success: false, error: "Gmail credentials not configured" };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from,
      to,
      subject,
      html,
    });

    return { success: true };
  } catch (error) {
    return { success: false, error: `Nodemailer error: ${error}` };
  }
}

/**
 * Build the email HTML template
 */
function buildEmailTemplate({
  nom,
  mail,
  phone,
  objets,
  message,
}: {
  nom: string;
  mail: string;
  phone?: string;
  objets: string;
  message: string;
}): string {
  return `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8">
      <style>
        .christmas-font {
          font-family: 'Mountains of Christmas', cursive, Arial, sans-serif !important;
        }
      </style>
    </head>
    <body>
      <div class="christmas-font" style="max-width: 600px; margin: 0 auto; padding: 20px; background-color: #d6f1bf; border-radius: 10px;">
        <div style="background: linear-gradient(to right, #D4FC79, #96E6A1); padding: 30px; border-radius: 8px 8px 0 0; text-align: center; margin-bottom: 20px;">
          <h1 style="color: #0b1a05; margin: 0; font-size: 30px; font-weight: bold; text-shadow: 1px 1px 2px rgba(0,0,0,0.1);">
            📨 Portfolio 📨
          </h1>
        </div>

        <div style="padding: 30px; background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 6px #0b1a05; line-height: 1.6; color: #0b1a05;">
          <p style="font-size: 24px; margin-bottom: 20px;">Salut 👋👋, Tu as un nouveau message</p>

          <p style="font-size: 16px; margin-bottom: 20px;">
            📧 Objet: <strong style="color: #297a09;">${objets}</strong>
          </p>

          <div style="background: linear-gradient(to left, #D4FC79, #96E6A1); border-left: 4px solid #1c5523; padding: 15px; margin-bottom: 20px; border-radius: 4px 8px 8px 4px;">
            <p style="font-size: 16px; margin-bottom: 0; color: #03241a;">${message}</p>
          </div>

          <hr style="border: 1px solid #e2e8f0; margin: 30px 0;" />

          <h2 style="font-size: 20px; font-weight: bold; color: #048825; margin-bottom: 15px;">Envoyé par:</h2>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; line-height: 1.5; font-size: 16px">
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #D4FC79; font-weight: bold; width: 30%;">Nom :</td>
              <td style="padding: 8px; border-bottom: 1px solid #D4FC79;">${nom}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #D4FC79; font-weight: bold;">Email :</td>
              <td style="padding: 8px; border-bottom: 1px solid #D4FC79; color: #28052e !important;">${mail}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold;">Phone :</td>
              <td style="padding: 8px;">${phone}</td>
            </tr>
          </table>
        </div>

        <div style="text-align: center; padding-top: 20px; color: #490a74; font-size: 12px;">
          <p>© 2025 propulsé par Edwardo Ignace.</p>
        </div>
      </div>
    </body>
  </html>`;
}

export const sendMessage = async (
  _prevState: ActionState | null,
  formData: FormData
): Promise<ActionState> => {
  const validatedFields = contactSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    const errorField: Record<string, string> = {};
    validatedFields.error.issues.forEach((field) => {
      const path = field.path[0] as string;
      errorField[path] = field.message;
    });
    return {
      success: false,
      error: "Vérifier votre formulaire",
      detail: errorField,
    };
  }

  const { nom, mail, phone, objets, message } = validatedFields.data;
  const receiver = process.env.EMAIL_RECEIVER || mail;
  const fromEmail = process.env.EMAIL_FROM || "Portfolio <onboarding@resend.dev>";
  const html = buildEmailTemplate({ nom, mail, phone, objets, message });

  // Try Resend first
  let result = await sendWithResend(receiver, objets, html, fromEmail);

  // Fallback to nodemailer if Resend fails
  if (!result.success) {
    console.warn("Resend failed, falling back to nodemailer:", result.error);
    result = await sendWithNodemailer(receiver, objets, html, mail);
  }

  if (!result.success) {
    return { error: `Message non envoyé! ${result.error}` };
  }

  // Simulate delay for UX
  await new Promise((resolve) => setTimeout(resolve, CONTACT_SUCCESS_DELAY_MS));

  return { success: true };
};