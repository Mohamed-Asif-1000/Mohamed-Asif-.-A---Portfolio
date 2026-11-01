# portfolio/tests/test_contact.py
# Contact form validation, honeypot, throttling and notification behaviour.
from unittest.mock import patch

from portfolio.models import ContactMessage

from .base import BaseAPITestCase

VALID_PAYLOAD = {
    'name': 'Jane Doe',
    'email': 'jane@example.com',
    'subject': 'Hello',
    'message': 'This is a long enough message.',
}


class ContactViewTests(BaseAPITestCase):
    URL = '/api/contact/'

    def test_valid_submission_creates_message(self):
        response = self.client.post(self.URL, VALID_PAYLOAD)
        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_invalid_email_returns_400(self):
        payload = {**VALID_PAYLOAD, 'email': 'not-an-email'}
        response = self.client.post(self.URL, payload)
        self.assertEqual(response.status_code, 400)

    def test_empty_fields_return_400(self):
        response = self.client.post(self.URL, {'name': '', 'email': '', 'subject': '', 'message': ''})
        self.assertEqual(response.status_code, 400)

    def test_short_message_returns_400(self):
        payload = {**VALID_PAYLOAD, 'message': 'short'}
        response = self.client.post(self.URL, payload)
        self.assertEqual(response.status_code, 400)

    def test_honeypot_returns_201_without_saving(self):
        payload = {**VALID_PAYLOAD, 'website': 'http://spam.example'}
        response = self.client.post(self.URL, payload)
        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_sixth_request_is_throttled(self):
        for _ in range(5):
            self.assertEqual(self.client.post(self.URL, VALID_PAYLOAD).status_code, 201)
        self.assertEqual(self.client.post(self.URL, VALID_PAYLOAD).status_code, 429)

    def test_notification_is_attempted(self):
        with patch('portfolio.views.send_contact_notification') as notifier:
            response = self.client.post(self.URL, VALID_PAYLOAD)
        self.assertEqual(response.status_code, 201)
        notifier.assert_called_once()

    def test_notification_failure_still_returns_201(self):
        with patch('portfolio.views.send_contact_notification', side_effect=Exception('smtp down')):
            response = self.client.post(self.URL, VALID_PAYLOAD)
        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 1)
