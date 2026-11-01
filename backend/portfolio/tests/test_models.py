# portfolio/tests/test_models.py
# Model-level validation rules.
import datetime

from django.core.exceptions import ValidationError
from django.test import TestCase

from portfolio.models import Experience


class ExperienceCleanTests(TestCase):
    def test_current_job_must_not_have_end_date(self):
        experience = Experience(
            company='Acme', role='Dev', start_date=datetime.date(2022, 1, 1),
            is_current=True, end_date=datetime.date(2023, 1, 1),
        )
        with self.assertRaises(ValidationError) as ctx:
            experience.full_clean()
        self.assertIn('end_date', ctx.exception.message_dict)

    def test_past_job_requires_end_date(self):
        experience = Experience(
            company='Acme', role='Dev', start_date=datetime.date(2022, 1, 1),
            is_current=False, end_date=None,
        )
        with self.assertRaises(ValidationError) as ctx:
            experience.full_clean()
        self.assertIn('end_date', ctx.exception.message_dict)

    def test_current_job_without_end_date_is_valid(self):
        experience = Experience(
            company='Acme', role='Dev', start_date=datetime.date(2022, 1, 1),
            is_current=True, end_date=None, description='Working here.',
            technologies=['Django'],
        )
        experience.full_clean()
