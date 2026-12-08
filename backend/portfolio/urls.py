# portfolio/urls.py
# API URL patterns for portfolio app
from django.urls import path
from . import views

urlpatterns = [
    path('', views.APIRootView.as_view(), name='api-root'),
    path('hero/', views.HeroProfileView.as_view(), name='hero'),
    path('about/', views.AboutView.as_view(), name='about'),
    path('contact-section/', views.ContactSectionView.as_view(), name='contact-section'),
    path('skills/', views.SkillsView.as_view(), name='skills'),
    path('experience/', views.ExperienceView.as_view(), name='experience'),
    path('projects/', views.ProjectListView.as_view(), name='projects'),
    path('education/', views.EducationView.as_view(), name='education'),
    path('certificates/', views.CertificateView.as_view(), name='certificates'),
    path('achievements/', views.AchievementView.as_view(), name='achievements'),
    path('testimonials/', views.TestimonialView.as_view(), name='testimonials'),
    path('resume/request/', views.ResumeRequestView.as_view(), name='resume-request'),
    path('contact/', views.ContactView.as_view(), name='contact'),
    path('health/', views.HealthCheckView.as_view(), name='health'),
    path('assistant/', views.AssistantView.as_view(), name='assistant'),
]
