# portfolio/tests/test_notifications.py
# Contact notification recipients and reply-to behaviour.
from django.core import mail
from django.test import override_settings

from .base import BaseAPITestCase

VALID_PAYLOAD = {
    'name': 'Jane Doe',
    'email': 'jane@example.com',
    'subject': 'Hello',
    'message': 'This is a long enough message.',
}


class ContactNotificationTests(BaseAPITestCase):
    URL = '/api/contact/'

    def setUp(self):
        super().setUp()
        mail.outbox.clear()

    @override_settings(NOTIFY_EMAIL_TO='')
    def test_no_notification_when_recipient_is_empty(self):
        response = self.client.post(self.URL, VALID_PAYLOAD)
        self.assertEqual(response.status_code, 201)
        self.assertEqual(len(mail.outbox), 0)

    @override_settings(
        NOTIFY_EMAIL_TO='notify@example.com',
        DEFAULT_FROM_EMAIL='from@example.com',
    )
    def test_notification_goes_to_owner_and_replies_to_visitor(self):
        response = self.client.post(self.URL, VALID_PAYLOAD)
        self.assertEqual(response.status_code, 201)
        self.assertEqual(len(mail.outbox), 1)

        notification = mail.outbox[0]
        self.assertEqual(notification.to, ['notify@example.com'])
        self.assertEqual(notification.from_email, 'from@example.com')
        self.assertEqual(notification.reply_to, ['jane@example.com'])
        self.assertNotIn('jane@example.com', notification.to)
