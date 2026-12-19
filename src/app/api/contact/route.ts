import { handle, HttpError, json, readJson } from '@/lib/http';
import { contactSchema } from '@/features/contact/schemas';
import { addMessage, setMessageNotificationStatus } from '@/features/contact/server/repository';
import { sendContactNotification } from '@/features/contact/server/mail';
import { consumeRateLimit } from '@/lib/rate-limit';

export const POST = handle(async (request) => {
  const parsed = contactSchema.safeParse(await readJson(request));
  if (!parsed.success) throw new HttpError(400, 'Enter a valid name, email, subject, and message.');
  if (parsed.data.website) {
    return json({
      ok: true,
      message: 'Thank you for your message!',
      notificationSent: false,
      notificationStatus: 'not_configured',
    }, 201);
  }

  const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const rate = consumeRateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
  if (!rate.allowed) {
    throw new HttpError(429, `Too many messages. Please try again in ${rate.retryAfterSeconds} seconds.`);
  }

  const { website: _website, ...messageInput } = parsed.data;
  const saved = await addMessage(messageInput);
  if (saved.duplicate && saved.notification_status === 'sent') {
    return json({
      ok: true,
      message: 'Thank you for your message!',
      notificationSent: true,
      notificationStatus: 'sent',
      duplicate: true,
    });
  }
  let notificationSent = false;
  let notificationStatus: 'sent' | 'failed' | 'not_configured' = 'not_configured';
  let notificationError: string | null = null;
  try {
    notificationSent = await sendContactNotification(saved);
    notificationStatus = notificationSent ? 'sent' : 'not_configured';
    if (!notificationSent) console.warn('Contact message saved, but email notification is not configured.');
  } catch (error) {
    notificationStatus = 'failed';
    notificationError = error instanceof Error ? error.message : 'SMTP delivery failed.';
    console.error('Contact email delivery failed.', error);
  }
  try {
    await setMessageNotificationStatus(saved.id, notificationStatus, notificationError);
  } catch (error) {
    console.error('Contact message was saved, but its notification status could not be updated.', error);
  }
  return json({
    ok: true,
    message: 'Thank you for your message!',
    notificationSent,
    notificationStatus,
    duplicate: saved.duplicate === true,
  }, 201);
});
