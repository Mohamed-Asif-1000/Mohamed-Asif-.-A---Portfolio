# portfolio/tests/test_admin.py
# Admin singleton guards.
from django.contrib.admin.sites import AdminSite
from django.contrib.auth.models import User
from django.test import RequestFactory
from unittest.mock import patch

from portfolio.admin import (
    ContactSectionAdmin, HeroProfileAdmin, HeroProfileAdminForm, ResumeAdmin,
)
from portfolio.models import ContactSection, HeroProfile, Resume

from .base import BaseAPITestCase


class HeroProfileAdminTests(BaseAPITestCase):
    def setUp(self):
        super().setUp()
        self.request = RequestFactory().get('/admin/')
        self.request.user = User.objects.create_superuser(
            username='admin', email='admin@example.com', password='test-pass-123',
        )
        self.model_admin = HeroProfileAdmin(HeroProfile, AdminSite())

    def test_add_allowed_when_no_profile_exists(self):
        self.assertTrue(self.model_admin.has_add_permission(self.request))

    def test_add_blocked_when_profile_exists(self):
        self.make_hero()
        self.assertFalse(self.model_admin.has_add_permission(self.request))

    def test_roles_are_entered_one_per_line_and_saved_in_order(self):
        form = HeroProfileAdminForm(data={
            'name': 'Example Developer',
            'roles': 'Backend Developer\n Django Developer \n\nFull-Stack Developer',
            'bio_short': 'I build web applications.',
        })

        self.assertTrue(form.is_valid(), form.errors)
        profile = form.save()

        self.assertEqual(
            profile.roles,
            ['Backend Developer', 'Django Developer', 'Full-Stack Developer'],
        )

    def test_existing_roles_are_shown_one_per_line(self):
        profile = self.make_hero(roles=['Backend Developer', 'Django Developer'])

        form = HeroProfileAdminForm(instance=profile)

        self.assertEqual(
            form['roles'].value(),
            'Backend Developer\nDjango Developer',
        )


class ContactSectionAdminTests(BaseAPITestCase):
    def setUp(self):
        super().setUp()
        self.request = RequestFactory().get('/admin/')
        self.request.user = User.objects.create_superuser(
            username='admin', email='admin@example.com', password='test-pass-123',
        )
        self.model_admin = ContactSectionAdmin(ContactSection, AdminSite())

    def test_add_allowed_when_contact_section_is_empty(self):
        self.assertTrue(self.model_admin.has_add_permission(self.request))

    def test_add_blocked_when_contact_section_exists(self):
        ContactSection.objects.create()
        self.assertFalse(self.model_admin.has_add_permission(self.request))


class ResumeAdminTests(BaseAPITestCase):
    def setUp(self):
        super().setUp()
        self.request = RequestFactory().get('/admin/')
        self.request.user = User.objects.create_superuser(
            username='admin', email='admin@example.com', password='test-pass-123',
        )
        self.model_admin = ResumeAdmin(Resume, AdminSite())

    def test_resume_can_be_deleted_from_admin(self):
        resume = Resume.objects.create(file='media/resumes/test-resume.pdf')

        with patch(
            'cloudinary_storage.storage.RawMediaCloudinaryStorage.delete',
            return_value=True,
        ) as delete_file:
            self.model_admin.delete_model(self.request, resume)

        delete_file.assert_called_once_with('media/resumes/test-resume.pdf')
        self.assertFalse(Resume.objects.exists())
        self.assertTrue(self.model_admin.has_add_permission(self.request))

    def test_cloudinary_failure_keeps_resume_record(self):
        resume = Resume.objects.create(file='media/resumes/test-resume.pdf')

        with patch(
            'cloudinary_storage.storage.RawMediaCloudinaryStorage.delete',
            side_effect=RuntimeError('Cloudinary unavailable'),
        ):
            with self.assertRaisesMessage(RuntimeError, 'Cloudinary unavailable'):
                self.model_admin.delete_model(self.request, resume)

        self.assertTrue(Resume.objects.filter(pk=resume.pk).exists())

    def test_bulk_delete_removes_cloudinary_files(self):
        resumes = [
            Resume.objects.create(file=f'media/resumes/test-{index}.pdf')
            for index in range(2)
        ]

        with patch(
            'cloudinary_storage.storage.RawMediaCloudinaryStorage.delete',
            return_value=True,
        ) as delete_file:
            self.model_admin.delete_queryset(self.request, Resume.objects.all())

        self.assertEqual(delete_file.call_count, 2)
        self.assertFalse(Resume.objects.exists())
