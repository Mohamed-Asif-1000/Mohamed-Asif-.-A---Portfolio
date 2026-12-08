# portfolio/tests/test_endpoints.py
# GET endpoints, empty-state 404s and the DB-free health check.
from portfolio.models import About, ContactSection, HeroProfile, SkillCategory

from portfolio.tests.base import BaseAPITestCase


class ListEndpointTests(BaseAPITestCase):
    def setUp(self):
        super().setUp()
        hero = self.make_hero()
        category = SkillCategory.objects.create(name='Backend', order=0)
        self.make_skill(category)
        self.make_about()
        self.make_experience()
        self.make_project()
        self.make_education()
        self.make_certificate()
        self.make_achievement()
        self.make_testimonial()
        self.hero = hero

    def test_list_endpoints_return_200(self):
        for path in (
            '/api/skills/', '/api/experience/', '/api/projects/',
            '/api/education/', '/api/certificates/', '/api/achievements/',
            '/api/testimonials/',
        ):
            with self.subTest(path=path):
                self.assertEqual(self.client.get(path).status_code, 200)

    def test_api_root_lists_available_endpoints(self):
        response = self.client.get('/api/')

        self.assertEqual(response.status_code, 200)
        endpoints = response.json()
        self.assertEqual(set(endpoints), {
            'hero', 'about', 'contact_section', 'skills', 'experience',
            'projects', 'education', 'certificates', 'achievements',
            'testimonials', 'resume_request', 'contact', 'health', 'assistant',
        })
        self.assertEqual(endpoints['hero'], 'http://testserver/api/hero/')
        self.assertEqual(endpoints['health'], 'http://testserver/api/health/')

    def test_hero_and_about_return_200_with_data(self):
        self.assertEqual(self.client.get('/api/hero/').status_code, 200)
        self.assertEqual(self.client.get('/api/about/').status_code, 200)

    def test_hero_returns_404_when_empty(self):
        HeroProfile.objects.all().delete()
        self.assertEqual(self.client.get('/api/hero/').status_code, 404)

    def test_hero_does_not_expose_phone(self):
        response = self.client.get('/api/hero/')
        self.assertEqual(response.status_code, 200)
        self.assertNotIn('phone', response.json())

    def test_hero_returns_all_configured_roles(self):
        roles = [
            'Backend Developer',
            'Django Developer',
            'API Engineer',
            'Full-Stack Developer',
        ]
        self.hero.roles = roles
        self.hero.save(update_fields=['roles'])

        response = self.client.get('/api/hero/')

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['roles'], roles)

    def test_about_returns_404_when_empty(self):
        About.objects.all().delete()
        self.assertEqual(self.client.get('/api/about/').status_code, 404)

    def test_contact_section_returns_configured_content(self):
        contact = ContactSection.objects.create(
            heading='',
            description='I’m interested in Django and full-stack development roles.',
            email='contact@example.com',
            linkedin_url='https://www.linkedin.com/in/example',
            github_url='https://github.com/example',
            location='Remote',
        )

        response = self.client.get('/api/contact-section/')

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {
            'id': contact.id,
            'heading': '',
            'description': 'I’m interested in Django and full-stack development roles.',
            'email': 'contact@example.com',
            'linkedin_url': 'https://www.linkedin.com/in/example',
            'github_url': 'https://github.com/example',
            'location': 'Remote',
        })

    def test_contact_section_returns_404_when_not_configured(self):
        self.assertEqual(self.client.get('/api/contact-section/').status_code, 404)

    def test_read_endpoints_are_not_throttled(self):
        for _ in range(150):
            self.assertEqual(self.client.get('/api/projects/').status_code, 200)

    def test_root_is_not_the_admin_entry_point(self):
        response = self.client.get('/')
        self.assertEqual(response.status_code, 404)

    def test_admin_login_page_returns_200(self):
        response = self.client.get('/admin/', follow=True)
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'id="login-form"')

    def test_health_returns_ok_without_db(self):
        with self.assertNumQueries(0):
            response = self.client.get('/api/health/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {'status': 'ok'})

    def test_public_resume_file_endpoints_are_not_available(self):
        self.assertEqual(self.client.get('/api/resume/').status_code, 404)
        self.assertEqual(self.client.get('/api/resume/').status_code, 404)
        self.assertEqual(self.client.get('/api/resume/download/').status_code, 404)
