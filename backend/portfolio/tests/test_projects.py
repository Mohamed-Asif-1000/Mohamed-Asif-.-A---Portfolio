# portfolio/tests/test_projects.py
# Project filtering, ordering and response field exposure.
from .base import BaseAPITestCase


class ProjectViewTests(BaseAPITestCase):
    URL = '/api/projects/'

    def test_tech_filter_matches_exactly(self):
        self.make_project(title='Django App', technologies=['Django', 'PostgreSQL'])
        self.make_project(title='React App', technologies=['React', 'TypeScript'])
        response = self.client.get(self.URL, {'tech': 'Django'})
        self.assertEqual(response.status_code, 200)
        titles = [item['title'] for item in response.json()]
        self.assertEqual(titles, ['Django App'])

    def test_tech_filter_is_case_sensitive(self):
        self.make_project(title='Django App', technologies=['Django'])
        response = self.client.get(self.URL, {'tech': 'django'})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), [])

    def test_featured_projects_come_first(self):
        self.make_project(title='Normal', is_featured=False, order=1)
        self.make_project(title='Featured', is_featured=True, order=5)
        response = self.client.get(self.URL)
        titles = [item['title'] for item in response.json()]
        self.assertEqual(titles[0], 'Featured')

    def test_view_count_and_created_at_are_not_exposed(self):
        self.make_project(title='Django App')
        item = self.client.get(self.URL).json()[0]
        self.assertNotIn('view_count', item)
        self.assertNotIn('created_at', item)

    def test_expected_fields_are_exposed(self):
        self.make_project(title='Django App')
        item = self.client.get(self.URL).json()[0]
        for field in (
            'id', 'title', 'description', 'thumbnail', 'github_url', 'live_url',
            'technologies', 'is_featured', 'order', 'case_study_problem',
            'case_study_approach', 'case_study_challenges', 'case_study_outcome',
        ):
            self.assertIn(field, item)
