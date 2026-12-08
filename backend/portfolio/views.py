# portfolio/views.py
# API Views to serve portfolio data
import os
import hashlib
import logging
from django.http import Http404
from django.db import connection, transaction
from django.db.models import F
from django.core.cache import cache
from django.utils import timezone
from rest_framework import generics, status
from rest_framework.reverse import reverse
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.serializers import Serializer, CharField
from rest_framework.throttling import AnonRateThrottle
from google import genai
from google.genai import types
from .notifications import send_contact_notification, send_resume_request_notification
from .assistant import build_system_prompt
from .models import (
    HeroProfile, About, ContactSection, SkillCategory, Experience,
    Project, Education, Certificate, Achievement, Testimonial, ResumeRequest,
    AssistantDailyUsage,
)
from .serializers import (
    HeroProfileSerializer, AboutSerializer, ContactSectionSerializer,
    SkillCategorySerializer, ExperienceSerializer,
    ProjectSerializer, EducationSerializer, CertificateSerializer, AchievementSerializer,
    TestimonialSerializer, ContactMessageSerializer, ResumeRequestSerializer
)

logger = logging.getLogger(__name__)


class ContactRateThrottle(AnonRateThrottle):
    scope = 'contact'


class ResumeRequestRateThrottle(AnonRateThrottle):
    scope = 'resume_request'


class AssistantRateThrottle(AnonRateThrottle):
    scope = 'assistant'


class AssistantQuestionSerializer(Serializer):
    question = CharField(min_length=3, max_length=300, trim_whitespace=True)


class APIRootView(APIView):
    def get(self, request, *args, **kwargs):
        endpoint_names = (
            'hero', 'about', 'contact-section', 'skills', 'experience',
            'projects', 'education', 'certificates', 'achievements',
            'testimonials', 'resume-request', 'contact', 'health', 'assistant',
        )
        return Response({
            name.replace('-', '_'): reverse(name, request=request)
            for name in endpoint_names
        })


def _reserve_daily_assistant_usage(usage_date, daily_limit):
    if daily_limit <= 0:
        return False
    with transaction.atomic():
        usage, _ = AssistantDailyUsage.objects.get_or_create(usage_date=usage_date)
        return AssistantDailyUsage.objects.filter(
            pk=usage.pk,
            request_count__lt=daily_limit,
        ).update(request_count=F('request_count') + 1) == 1


def _release_daily_assistant_usage(usage_date):
    AssistantDailyUsage.objects.filter(
        usage_date=usage_date,
        request_count__gt=0,
    ).update(request_count=F('request_count') - 1)


def _finish_reason_name(reason):
    if reason is None:
        return None
    name = getattr(reason, 'name', None) or getattr(reason, 'value', None) or reason
    name = str(name).upper().rsplit('.', 1)[-1]
    if name.startswith('FINISH_REASON_'):
        name = name[len('FINISH_REASON_'):]
    return name


def _generation_metadata(response):
    candidates = getattr(response, 'candidates', None) or []
    finish_reasons = [
        _finish_reason_name(getattr(candidate, 'finish_reason', None))
        for candidate in candidates
    ]
    usage = getattr(response, 'usage_metadata', None)
    token_counts = {
        'prompt': getattr(usage, 'prompt_token_count', None),
        'response': getattr(usage, 'response_token_count', None),
        'thoughts': getattr(usage, 'thoughts_token_count', None),
    }
    return finish_reasons, token_counts


class HeroProfileView(generics.RetrieveAPIView):
    serializer_class = HeroProfileSerializer

    def get_object(self):
        obj = HeroProfile.objects.first()
        if obj is None:
            raise Http404("Hero profile not found")
        return obj


class AboutView(generics.RetrieveAPIView):
    serializer_class = AboutSerializer

    def get_object(self):
        obj = About.objects.first()
        if obj is None:
            raise Http404("About not found")
        return obj


class ContactSectionView(generics.RetrieveAPIView):
    serializer_class = ContactSectionSerializer

    def get_object(self):
        obj = ContactSection.objects.first()
        if obj is None:
            raise Http404("Contact section not configured")
        return obj


class SkillsView(generics.ListAPIView):
    serializer_class = SkillCategorySerializer
    queryset = SkillCategory.objects.prefetch_related('skills').all()


class ExperienceView(generics.ListAPIView):
    serializer_class = ExperienceSerializer
    queryset = Experience.objects.all()


class ProjectListView(generics.ListAPIView):
    serializer_class = ProjectSerializer

    def get_queryset(self):
        # Featured projects first, then manual order, then newest.
        queryset = Project.objects.order_by('-is_featured', 'order', '-created_at')
        tech_filter = self.request.query_params.get('tech')
        if tech_filter:
            # Exact, case-sensitive match against the technologies list.
            if connection.vendor == 'sqlite':
                queryset = [
                    project for project in queryset
                    if tech_filter in project.technologies
                ]
            else:
                queryset = queryset.filter(technologies__contains=[tech_filter])
        return queryset


class EducationView(generics.ListAPIView):
    serializer_class = EducationSerializer
    queryset = Education.objects.all()


class CertificateView(generics.ListAPIView):
    serializer_class = CertificateSerializer

    def get_queryset(self):
        queryset = Certificate.objects.all()
        category_filter = self.request.query_params.get('category')
        if category_filter:
            queryset = queryset.filter(category=category_filter)
        return queryset


class AchievementView(generics.ListAPIView):
    serializer_class = AchievementSerializer
    queryset = Achievement.objects.all()


class TestimonialView(generics.ListAPIView):
    serializer_class = TestimonialSerializer
    queryset = Testimonial.objects.all()


class ResumeRequestView(APIView):
    throttle_classes = [ResumeRequestRateThrottle]

    def post(self, request, *args, **kwargs):
        serializer = ResumeRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        if serializer.validated_data.get('website'):
            return Response(
                {'message': 'Your request has been received.'},
                status=status.HTTP_201_CREATED,
            )

        resume_request = ResumeRequest.objects.create(
            email=serializer.validated_data['email'],
        )
        try:
            send_resume_request_notification(resume_request)
        except Exception:
            logger.exception('Resume request notification failed')
        return Response(
            {
                'message': (
                    "Thanks! Your request has been received. I'll review it "
                    "and contact you if I can share a suitable resume."
                )
            },
            status=status.HTTP_201_CREATED,
        )


class ContactView(APIView):
    throttle_classes = [ContactRateThrottle]

    def post(self, request, *args, **kwargs):
        if request.data.get('website'):
            return Response({'message': 'Message Sent Successfully!'}, status=status.HTTP_201_CREATED)
        serializer = ContactMessageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        instance = serializer.save()
        try:
            send_contact_notification(instance)
        except Exception:
            logger.exception("Contact notification failed")
        return Response({'message': 'Message Sent Successfully!'}, status=status.HTTP_201_CREATED)


class HealthCheckView(APIView):
    permission_classes = []
    throttle_classes = []

    def get(self, request, *args, **kwargs):
        return Response({'status': 'ok'}, status=status.HTTP_200_OK)


class AssistantView(APIView):
    throttle_classes = [AssistantRateThrottle]

    def post(self, request, *args, **kwargs):
        serializer = AssistantQuestionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        question = serializer.validated_data['question']

        api_key = os.environ.get('GEMINI_API_KEY')
        if not api_key:
            return Response({'detail': 'The assistant is unavailable right now.'},
                            status=status.HTTP_503_SERVICE_UNAVAILABLE)

        # Check the response cache before reserving provider quota.
        system_prompt = build_system_prompt()
        prompt_hash = hashlib.sha256(system_prompt.encode()).hexdigest()
        question_hash = hashlib.sha256(question.lower().strip().encode()).hexdigest()
        cache_key = f'assistant_q_{prompt_hash}_{question_hash}'
        cached = cache.get(cache_key)
        if cached is not None:
            return Response({'answer': cached})

        # The conditional database update is atomic across application workers.
        daily_limit = int(os.environ.get('ASSISTANT_DAILY_LIMIT') or 100)
        usage_date = timezone.localdate()
        if not _reserve_daily_assistant_usage(usage_date, daily_limit):
            return Response({'detail': 'Daily assistant limit reached. Please try again tomorrow.'},
                            status=status.HTTP_429_TOO_MANY_REQUESTS)

        try:
            with genai.Client(
                api_key=api_key,
                http_options=types.HttpOptions(
                    timeout=20_000,
                    retry_options=types.HttpRetryOptions(attempts=1),
                ),
            ) as client:
                response = client.models.generate_content(
                    model=os.environ.get('GEMINI_MODEL', 'gemini-3.5-flash-lite'),
                    contents=question,
                    config=types.GenerateContentConfig(
                        system_instruction=system_prompt,
                        max_output_tokens=512,
                        temperature=0,
                        thinking_config=types.ThinkingConfig(thinking_level='minimal'),
                    ),
                )
            finish_reasons, token_counts = _generation_metadata(response)
            logger.info(
                'Assistant generation metadata: finish_reasons=%s token_counts=%s',
                finish_reasons,
                token_counts,
            )
            if any(reason == 'MAX_TOKENS' for reason in finish_reasons):
                raise ValueError('Gemini response reached the output token limit')
            if any(
                reason not in (None, 'STOP', 'UNSPECIFIED')
                for reason in finish_reasons
            ):
                raise ValueError('Gemini response did not complete normally')
            answer = (response.text or '').strip()
            if not answer:
                raise ValueError('Gemini returned an empty assistant response')
        except Exception as error:
            _release_daily_assistant_usage(usage_date)
            logger.warning(
                'Assistant generation failed (%s)',
                type(error).__name__,
            )
            return Response({'detail': 'The assistant is unavailable right now.'},
                            status=status.HTTP_503_SERVICE_UNAVAILABLE)

        cache.set(cache_key, answer, 3600)
        return Response({'answer': answer})
