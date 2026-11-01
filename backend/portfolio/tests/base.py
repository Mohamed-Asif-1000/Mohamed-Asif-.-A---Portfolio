# portfolio/tests/base.py
# Shared test base: no Cloudinary, no real email, isolated cache.
import datetime

from django.core.cache import cache
from django.test import TestCase, override_settings
from rest_framework.test import APIClient

from portfolio.models import (
    About, Achievement, Certificate, Education, Experience,
    HeroProfile, Project, Skill, SkillCategory, Testimonial,
)

TEST_STORAGES = {
    'default': {'BACKEND': 'django.core.files.storage.InMemoryStorage'},
    'staticfiles': {'BACKEND': 'django.contrib.staticfiles.storage.StaticFilesStorage'},
}


@override_settings(
    STORAGES=TEST_STORAGES,
    EMAIL_BACKEND='django.core.mail.backends.locmem.EmailBackend',
    ALLOWED_HOSTS=['testserver', 'localhost'],
    SECURE_SSL_REDIRECT=False,
)
class BaseAPITestCase(TestCase):
    def setUp(self):
        super().setUp()
        cache.clear()
        self.client = APIClient()

    def make_hero(self, **kwargs):
        defaults = {
            'name': 'Mohamed Asif.A',
            'roles': ['Django Developer'],
            'bio_short': 'Backend developer.',
            'is_available': True,
            'email': 'asif@example.com',
            'phone': '+91 00000 00000',
            'location': 'Kerala',
        }
        defaults.update(kwargs)
        return HeroProfile.objects.create(**defaults)

    def make_about(self, **kwargs):
        defaults = {
            'heading': 'About me',
            'description': 'I build web apps.',
            'years_of_experience': 3,
            'projects_completed': 10,
            'certification_count': 5,
        }
        defaults.update(kwargs)
        return About.objects.create(**defaults)

    def make_skill(self, category, **kwargs):
        defaults = {'name': 'Django', 'proficiency': 90, 'icon': 'devicon-django-plain', 'order': 0}
        defaults.update(kwargs)
        return Skill.objects.create(category=category, **defaults)

    def make_experience(self, **kwargs):
        defaults = {
            'company': 'Acme',
            'role': 'Backend Developer',
            'employment_type': 'Full-time',
            'start_date': datetime.date(2022, 1, 1),
            'end_date': datetime.date(2023, 1, 1),
            'is_current': False,
            'description': 'Built APIs.',
            'technologies': ['Django'],
            'location': 'Remote',
        }
        defaults.update(kwargs)
        return Experience.objects.create(**defaults)

    def make_project(self, **kwargs):
        defaults = {
            'title': 'Portfolio API',
            'description': 'A REST API.',
            'technologies': ['Django', 'PostgreSQL'],
            'is_featured': False,
            'order': 0,
        }
        defaults.update(kwargs)
        return Project.objects.create(**defaults)

    def make_education(self, **kwargs):
        defaults = {
            'institution': 'University',
            'degree': 'B.Tech',
            'field_of_study': 'CSE',
            'start_year': 2018,
            'end_year': 2022,
            'is_current': False,
        }
        defaults.update(kwargs)
        return Education.objects.create(**defaults)

    def make_certificate(self, **kwargs):
        defaults = {
            'title': 'AWS Certified',
            'issuer': 'Amazon',
            'category': 'cloud',
            'issue_date': datetime.date(2023, 5, 1),
        }
        defaults.update(kwargs)
        return Certificate.objects.create(**defaults)

    def make_achievement(self, **kwargs):
        defaults = {'icon': '🏆', 'label': 'Hackathons', 'count': 4, 'suffix': '+'}
        defaults.update(kwargs)
        return Achievement.objects.create(**defaults)

    def make_testimonial(self, **kwargs):
        defaults = {
            'name': 'Jane Doe',
            'designation': 'Manager',
            'company': 'Acme',
            'quote': 'Great work.',
        }
        defaults.update(kwargs)
        return Testimonial.objects.create(**defaults)

    def make_skill_category(self, **kwargs):
        defaults = {'name': 'Backend', 'order': 0}
        defaults.update(kwargs)
        return SkillCategory.objects.create(**defaults)
