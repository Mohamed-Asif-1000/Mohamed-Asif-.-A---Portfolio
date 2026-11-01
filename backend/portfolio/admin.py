# portfolio/admin.py
# Admin configuration for all portfolio models
from django.contrib import admin
from django import forms
from django.utils.html import format_html
from .models import (
    HeroProfile, About, ContactSection, Skill, SkillCategory, Experience,
    Project, Education, Certificate, Achievement, Testimonial, ContactMessage,
    ResumeRequest, Resume
)

admin.site.site_header = "Mohamed Asif - Portfolio Admin"
admin.site.site_title = "Portfolio CMS"
admin.site.index_title = "Manage Your Portfolio Content"


class HeroProfileAdminForm(forms.ModelForm):
    roles = forms.CharField(
        required=False,
        widget=forms.Textarea(attrs={'rows': 4}),
        help_text="Enter one role per line. Each non-empty line appears in the hero typewriter.",
    )

    class Meta:
        model = HeroProfile
        fields = '__all__'

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        roles = self.instance.roles if self.instance.pk else []
        if isinstance(roles, list):
            self.initial['roles'] = '\n'.join(
                role for role in roles if isinstance(role, str)
            )

    def clean_roles(self):
        return [
            role.strip()
            for role in self.cleaned_data['roles'].splitlines()
            if role.strip()
        ]


@admin.register(HeroProfile)
class HeroProfileAdmin(admin.ModelAdmin):
    form = HeroProfileAdminForm
    list_display = ('name', 'is_available', 'email')
    fieldsets = (
        ("Your Identity", {
            'fields': ('name', 'roles', 'bio_short', 'profile_image', 'is_available')
        }),
        ("Contact & Social Links", {
            'fields': ('github_url', 'linkedin_url', 'leetcode_url', 'email', 'phone', 'location')
        }),
    )

    def has_add_permission(self, request):
        # Only allow adding if no HeroProfile exists
        if self.model.objects.exists():
            return False
        return super().has_add_permission(request)

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(About)
class AboutAdmin(admin.ModelAdmin):
    list_display = ('heading', 'years_of_experience', 'projects_completed', 'certification_count')

    def has_add_permission(self, request):
        if self.model.objects.exists():
            return False
        return super().has_add_permission(request)

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(ContactSection)
class ContactSectionAdmin(admin.ModelAdmin):
    list_display = ('heading', 'email', 'location')
    fieldsets = (
        ("Contact Copy", {
            'fields': ('heading', 'description')
        }),
        ("Contact Links", {
            'fields': ('email', 'linkedin_url', 'github_url', 'location')
        }),
    )

    def has_add_permission(self, request):
        if self.model.objects.exists():
            return False
        return super().has_add_permission(request)

    def has_delete_permission(self, request, obj=None):
        return False


class SkillInline(admin.TabularInline):
    model = Skill
    extra = 1
    ordering = ('order',)


@admin.register(SkillCategory)
class SkillCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'order')
    inlines = [SkillInline]
    ordering = ('order',)


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ('company', 'role', 'employment_type', 'start_date', 'end_date', 'is_current')
    list_filter = ('employment_type', 'is_current')
    list_editable = ('is_current',)
    search_fields = ('company', 'role')


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'is_featured', 'order', 'view_count', 'thumbnail_preview')
    list_editable = ('is_featured', 'order')
    readonly_fields = ('view_count', 'created_at', 'thumbnail_preview')
    search_fields = ('title', 'description')
    fieldsets = (
        (None, {
            'fields': ('title', 'description', 'thumbnail', 'thumbnail_preview', 'technologies',
                       'github_url', 'live_url', 'is_featured', 'order', 'view_count', 'created_at')
        }),
        ("Case Study", {
            'classes': ('collapse',),
            'description': 'Fill these to show the Case Study button on the project card.',
            'fields': ('case_study_problem', 'case_study_approach', 'case_study_challenges', 'case_study_outcome')
        }),
    )

    def thumbnail_preview(self, obj):
        if obj.thumbnail:
            return format_html('<img src="{}" width="60" height="60" style="object-fit: cover;" />', obj.thumbnail.url)
        return "No Image"

    thumbnail_preview.short_description = "Thumbnail"


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = ('institution', 'degree', 'field_of_study', 'start_year', 'end_year', 'is_current')
    list_editable = ('is_current',)
    search_fields = ('institution', 'degree')


@admin.register(Certificate)
class CertificateAdmin(admin.ModelAdmin):
    list_display = ('title', 'issuer', 'category', 'issue_date', 'order')
    list_filter = ('category',)
    list_editable = ('order',)
    search_fields = ('title', 'issuer')


@admin.register(Achievement)
class AchievementAdmin(admin.ModelAdmin):
    list_display = ('icon', 'label', 'count', 'suffix', 'order')
    list_editable = ('order',)


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('name', 'designation', 'company', 'order')
    list_editable = ('order',)
    search_fields = ('name', 'quote')


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subject', 'is_read', 'created_at')
    list_editable = ('is_read',)
    list_filter = ('is_read',)
    search_fields = ('name', 'email', 'subject')
    readonly_fields = ('name', 'email', 'subject', 'message', 'created_at')

    def has_add_permission(self, request):
        return False


@admin.register(ResumeRequest)
class ResumeRequestAdmin(admin.ModelAdmin):
    list_display = ('email', 'is_read', 'created_at')
    list_editable = ('is_read',)
    list_filter = ('is_read',)
    search_fields = ('email',)
    readonly_fields = ('email', 'created_at')

    def has_add_permission(self, request):
        return False


@admin.register(Resume)
class ResumeAdmin(admin.ModelAdmin):
    list_display = ("file", "updated_at")
    readonly_fields = ("updated_at",)

    def has_add_permission(self, request):
        if self.model.objects.exists():
            return False
        return super().has_add_permission(request)

    def delete_model(self, request, obj):
        if obj.file:
            obj.file.delete(save=False)
        super().delete_model(request, obj)

    def delete_queryset(self, request, queryset):
        for resume in queryset.iterator():
            self.delete_model(request, resume)
