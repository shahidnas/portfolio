'use server';

import { z } from 'zod';

/** Validation schema shared by the client form and the server action. */
export const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name.').max(80),
  email: z.string().email('Please enter a valid email address.'),
  company: z.string().max(120).optional().or(z.literal('')),
  budget: z.string().max(60).optional().or(z.literal('')),
  message: z
    .string()
    .min(10, 'Please tell me a little more about your project.')
    .max(4000),
});

export type ContactInput = z.infer<typeof contactSchema>;

export interface ContactResult {
  success: boolean;
  message: string;
}

/**
 * Server action that validates and "delivers" a contact submission.
 * Wire `RESEND_API_KEY` / `CONTACT_INBOX` (see .env.example) to send real
 * email; until then it validates and acknowledges safely.
 */
export async function submitContact(
  input: ContactInput,
): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message:
        parsed.error.issues[0]?.message ??
        'Please check the form and try again.',
    };
  }

  try {
    // ── Integration point ──────────────────────────────────────────
    // Example with Resend:
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({
    //     from: 'Portfolio <noreply@ashrafjamil.dev>',
    //     to: process.env.CONTACT_INBOX!,
    //     replyTo: parsed.data.email,
    //     subject: `New inquiry from ${parsed.data.name}`,
    //     text: parsed.data.message,
    //   });
    // ───────────────────────────────────────────────────────────────

    // Log server-side so submissions are never silently lost in dev.
    console.info('[contact] new submission', {
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company,
    });

    return {
      success: true,
      message:
        "Thank you! Your message has been received — I'll get back to you within 24 hours.",
    };
  } catch (error) {
    console.error('[contact] delivery failed', error);
    return {
      success: false,
      message:
        'Something went wrong sending your message. Please email me directly at codedecode97@gmail.com.',
    };
  }
}
