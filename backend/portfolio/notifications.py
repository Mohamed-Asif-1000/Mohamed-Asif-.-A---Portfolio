# portfolio/notifications.py
# Email notifications for contact messages and resume requests
import logging
from django.core.mail import EmailMessage
from django.conf import settings

logger = logging.getLogger(__name__)


def send_contact_notification(message):
    if not settings.NOTIFY_EMAIL_TO:
        logger.info('NOTIFY_EMAIL_TO not set; skipping notification')
        return

    try:
        email = EmailMessage(
            subject=f'New Contact: {message.subject}',
            body=f'Name: {message.name}\nEmail: {message.email}\nMessage: {message.message}',
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=[settings.NOTIFY_EMAIL_TO],
            reply_to=[message.email],
        )
        email.send(fail_silently=False)
    except Exception:
        logger.exception('Failed to send contact notification')


def send_resume_request_notification(request):
    if not settings.NOTIFY_EMAIL_TO:
        logger.info('NOTIFY_EMAIL_TO not set; skipping resume request notification')
        return

    try:
        email = EmailMessage(
            subject='New Resume Request',
            body=(
                f'A visitor requested a resume.\n\n'
                f'Requester email: {request.email}\n'
                f'Requested at: {request.created_at:%Y-%m-%d %H:%M %Z}\n\n'
                'No resume was sent automatically. Please review the request '
                'in Django admin and respond manually if appropriate.'
            ),
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=[settings.NOTIFY_EMAIL_TO],
            reply_to=[request.email],
        )
        email.send(fail_silently=False)
    except Exception:
        logger.exception('Failed to send resume request notification')
