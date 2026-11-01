# portfolio/serializers.py
# Serializers for the API endpoints - converts model data to JSON
from rest_framework import serializers
from .models import (
    HeroProfile, About, ContactSection, Skill, SkillCategory, Experience,
    Project, Education, Certificate, Achievement, Testimonial, ContactMessage,
)


class HeroProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = HeroProfile
        fields = ['id', 'name', 'roles', 'bio_short', 'profile_image', 'is_available',
                  'github_url', 'linkedin_url', 'leetcode_url', 'email', 'location']


class AboutSerializer(serializers.ModelSerializer):
    class Meta:
        model = About
        fields = ['id', 'heading', 'description', 'years_of_experience',
                  'projects_completed', 'certification_count']


class ContactSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactSection
        fields = [
            'id', 'heading', 'description', 'email', 'linkedin_url',
            'github_url', 'location',
        ]


class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = ['id', 'category', 'name', 'proficiency', 'icon', 'order']


class SkillCategorySerializer(serializers.ModelSerializer):
    skills = SkillSerializer(many=True, read_only=True)

    class Meta:
        model = SkillCategory
        fields = ['id', 'name', 'order', 'skills']


class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        fields = ['id', 'company', 'company_logo', 'role', 'employment_type',
                  'start_date', 'end_date', 'is_current', 'description',
                  'technologies', 'location', 'order']


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = ['id', 'title', 'description', 'thumbnail', 'github_url', 'live_url',
                  'technologies', 'is_featured', 'order',
                  'case_study_problem', 'case_study_approach',
                  'case_study_challenges', 'case_study_outcome']


class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        fields = ['id', 'institution', 'degree', 'field_of_study', 'start_year',
                  'end_year', 'is_current', 'cgpa', 'description', 'order']


class CertificateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Certificate
        fields = ['id', 'title', 'issuer', 'category', 'issue_date', 'expiry_date',
                  'credential_url', 'certificate_image', 'order']


class AchievementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Achievement
        fields = ['id', 'icon', 'label', 'count', 'suffix', 'order']


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = ['id', 'name', 'designation', 'company', 'quote', 'avatar',
                  'linkedin_url', 'order']


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['name', 'email', 'subject', 'message']

    def validate_name(self, value):
        if value is not None:
            value = value.strip()
        if not value:
            raise serializers.ValidationError('Name is required')
        if len(value) > 100:
            raise serializers.ValidationError('Name cannot exceed 100 characters')
        return value

    def validate_subject(self, value):
        if value is not None:
            value = value.strip()
        if not value:
            raise serializers.ValidationError('Subject is required')
        if len(value) > 200:
            raise serializers.ValidationError('Subject cannot exceed 200 characters')
        return value

    def validate_message(self, value):
        if value is not None:
            value = value.strip()
        if not value:
            raise serializers.ValidationError('Message is required')
        if len(value) < 10:
            raise serializers.ValidationError('Message must be at least 10 characters')
        if len(value) > 2000:
            raise serializers.ValidationError('Message cannot exceed 2000 characters')
        return value

    def validate_email(self, value):
        if value is not None:
            value = value.strip()
        return value


class ResumeRequestSerializer(serializers.Serializer):
    email = serializers.EmailField(max_length=254, trim_whitespace=True)
    website = serializers.CharField(
        max_length=200,
        required=False,
        allow_blank=True,
        write_only=True,
    )
