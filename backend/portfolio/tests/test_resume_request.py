from unittest.mock import patch

from django.core import mail
from django.test import override_settings

from portfolio.models import ResumeRequest

from .base import BaseAPITestCase


class ResumeRequestViewTests(BaseAPITestCase):
    URL = '/api/resume/request/'
    PAYLOAD = {'email': 'recruiter@example.com'}

    def test_request_is_saved_and_returns_manual_follow_up_message(self):
        response = self.client.post(self.URL, self.PAYLOAD)

        self.assertEqual(response.status_code, 201)
        self.assertEqual(ResumeRequest.objects.count(), 1)
        self.assertEqual(
            ResumeRequest.objects.get().email,
            'recruiter@example.com',
        )
        self.assertIn('contact you', response.json()['message'])

    def test_invalid_email_is_rejected(self):
        response = self.client.post(self.URL, {'email': 'not-an-email'})

        self.assertEqual(response.status_code, 400)
        self.assertEqual(ResumeRequest.objects.count(), 0)

    def test_honeypot_submission_is_not_saved(self):
        response = self.client.post(
            self.URL,
            {**self.PAYLOAD, 'website': 'https://spam.example'},
        )

        self.assertEqual(response.status_code, 201)
        self.assertEqual(ResumeRequest.objects.count(), 0)

    @override_settings(NOTIFY_EMAIL_TO='owner@example.com')
    def test_notification_is_sent_only_to_site_owner_without_resume(self):
        response = self.client.post(self.URL, self.PAYLOAD)

        self.assertEqual(response.status_code, 201)
        self.assertEqual(len(mail.outbox), 1)
        notification = mail.outbox[0]
        self.assertEqual(notification.to, ['owner@example.com'])
        self.assertEqual(notification.reply_to, ['recruiter@example.com'])
        self.assertEqual(notification.attachments, [])
        self.assertIn('No resume was sent automatically', notification.body)

    @patch(
        'portfolio.views.send_resume_request_notification',
        side_effect=RuntimeError('mail server unavailable'),
    )
    def test_notification_failure_does_not_lose_request(self, _notify):
        response = self.client.post(self.URL, self.PAYLOAD)

        self.assertEqual(response.status_code, 201)
        self.assertEqual(ResumeRequest.objects.count(), 1)

    def test_sixth_request_is_throttled(self):
        for _ in range(5):
            self.assertEqual(self.client.post(self.URL, self.PAYLOAD).status_code, 201)

        response = self.client.post(self.URL, self.PAYLOAD)

        self.assertEqual(response.status_code, 429)
        self.assertEqual(ResumeRequest.objects.count(), 5)
