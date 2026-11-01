# portfolio/models.py
# All database models for the portfolio website
from django.core.exceptions import ValidationError
from django.core.validators import MinValueValidator, MaxValueValidator
from django.db import models
from cloudinary_storage.storage import RawMediaCloudinaryStorage


def validate_pdf_file(upload):
    if not upload.name.lower().endswith(".pdf"):
        raise ValidationError("Upload a PDF file.")
    header = upload.read(5)
    upload.seek(0)
    if header != b"%PDF-":
        raise ValidationError("The uploaded file is not a valid PDF.")


class HeroProfile(models.Model):
    name = models.CharField(max_length=100, default="Mohamed Asif.A")
    roles = models.JSONField(default=list)
    bio_short = models.TextField()
    profile_image = models.ImageField(upload_to="profile/", blank=True, null=True)
    is_available = models.BooleanField(default=True)
    github_url = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)
    leetcode_url = models.URLField(blank=True)
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=20, blank=True)
    location = models.CharField(max_length=100, blank=True)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "Hero Profile"


class About(models.Model):
    heading = models.CharField(max_length=200)
    description = models.TextField()
    years_of_experience = models.PositiveBigIntegerField(default=0)
    projects_completed = models.PositiveBigIntegerField(default=0)
    certification_count = models.PositiveBigIntegerField(default=0)

    def __str__(self):
        return self.heading


class ContactSection(models.Model):
    heading = models.CharField(
        max_length=200,
        blank=True,
        default="",
        help_text="Optional. Leave blank to avoid a second heading in this section.",
    )
    description = models.TextField(
        default=(
            "I’m interested in Django and full-stack development roles, "
            "freelance projects, and thoughtful collaborations. Share a few "
            "details and I’ll get back to you when I can."
        ),
    )
    email = models.EmailField(blank=True)
    linkedin_url = models.URLField(blank=True)
    github_url = models.URLField(blank=True)
    location = models.CharField(max_length=100, blank=True)

    def __str__(self):
        return self.heading or "Contact Section"

    class Meta:
        verbose_name = "Contact Section"


class SkillCategory(models.Model):
    name = models.CharField(max_length=100)
    order = models.PositiveBigIntegerField(default=0)

    def __str__(self):
        return self.name

    class Meta:
        ordering = ["order"]
        verbose_name_plural = "Skill Categories"


class Skill(models.Model):
    category = models.ForeignKey(SkillCategory, on_delete=models.CASCADE, related_name="skills")
    name = models.CharField(max_length=100)
    proficiency = models.PositiveBigIntegerField(
        default=80,
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    icon = models.CharField(max_length=100, blank=True)
    order = models.PositiveBigIntegerField(default=0)

    def __str__(self):
        return self.name

    class Meta:
        ordering = ["order"]


class Experience(models.Model):
    EMPLOYMENT_TYPES = (
        ("Full-time", "Full-time"),
        ("Part-time", "Part-time"),
        ("Internship", "Internship"),
        ("Freelance", "Freelance"),
        ("Contract", "Contract"),
    )

    company = models.CharField(max_length=200)
    company_logo = models.ImageField(upload_to="logos/", blank=True, null=True)
    role = models.CharField(max_length=200)
    employment_type = models.CharField(max_length=50, choices=EMPLOYMENT_TYPES, default="Full-time")
    start_date = models.DateField()
    end_date = models.DateField(blank=True, null=True)
    is_current = models.BooleanField(default=False)
    description = models.TextField()
    technologies = models.JSONField(default=list)
    location = models.CharField(max_length=200, blank=True)
    order = models.PositiveBigIntegerField(default=0)

    def clean(self):
        super().clean()
        if self.is_current:
            if self.end_date is not None:
                raise ValidationError({"end_date": "End date must be empty for current roles"})
        else:
            if self.end_date is None:
                raise ValidationError({"end_date": "End date is required for past roles"})

    def __str__(self):
        return f"{self.role} at {self.company}"

    class Meta:
        ordering = ["-start_date"]


class Project(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    thumbnail = models.ImageField(upload_to="projects/", blank=True, null=True)
    github_url = models.URLField(blank=True)
    live_url = models.URLField(blank=True)
    technologies = models.JSONField(default=list)
    is_featured = models.BooleanField(default=False)
    view_count = models.PositiveBigIntegerField(default=0)
    order = models.PositiveBigIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    case_study_problem = models.TextField(blank=True)
    case_study_approach = models.TextField(blank=True)
    case_study_challenges = models.TextField(blank=True)
    case_study_outcome = models.TextField(blank=True)

    def __str__(self):
        return self.title

    class Meta:
        ordering = ["order", "-created_at"]


class Education(models.Model):
    institution = models.CharField(max_length=200)
    degree = models.CharField(max_length=200)
    field_of_study = models.CharField(max_length=200)
    start_year = models.PositiveIntegerField()
    end_year = models.PositiveIntegerField(blank=True, null=True)
    is_current = models.BooleanField(default=False)
    cgpa = models.DecimalField(max_digits=4, decimal_places=2, blank=True, null=True)
    description = models.TextField(blank=True)
    order = models.PositiveIntegerField(default=0)

    def __str__(self):
        return f"{self.degree} - {self.institution}"

    class Meta:
        ordering = ["-start_year"]


class Certificate(models.Model):
    CATEGORY_CHOICES = (
        ("backend", "Backend"),
        ("frontend", "Frontend"),
        ("cloud", "Cloud"),
        ("database", "Database"),
        ("ai", "AI"),
        ("other", "Other"),
    )

    title = models.CharField(max_length=200)
    issuer = models.CharField(max_length=200)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default="other")
    issue_date = models.DateField()
    expiry_date = models.DateField(blank=True, null=True)
    credential_url = models.URLField(blank=True)
    certificate_image = models.ImageField(upload_to="certificates/", blank=True, null=True)
    order = models.PositiveBigIntegerField(default=0)

    def __str__(self):
        return self.title

    class Meta:
        ordering = ["-issue_date"]


class Achievement(models.Model):
    icon = models.CharField(max_length=50, default="🏆")
    label = models.CharField(max_length=100)
    count = models.PositiveIntegerField()
    suffix = models.CharField(max_length=10, blank=True, default="+")
    order = models.PositiveIntegerField(default=0)

    def __str__(self):
        return self.label

    class Meta:
        ordering = ["order"]


class Testimonial(models.Model):
    name = models.CharField(max_length=100)
    designation = models.CharField(max_length=200)
    company = models.CharField(max_length=200, blank=True)
    quote = models.TextField()
    avatar = models.ImageField(upload_to="avatars/", blank=True, null=True)
    linkedin_url = models.URLField(blank=True)
    order = models.PositiveIntegerField(default=0)

    def __str__(self):
        return self.name

    class Meta:
        ordering = ["order"]


class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Message from {self.name} - {self.subject}"

    class Meta:
        ordering = ["-created_at"]


class ResumeRequest(models.Model):
    email = models.EmailField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Resume request from {self.email}"

    class Meta:
        ordering = ["-created_at"]


class AssistantDailyUsage(models.Model):
    usage_date = models.DateField(unique=True)
    request_count = models.PositiveIntegerField(default=0)

    def __str__(self):
        return f"Assistant requests on {self.usage_date}: {self.request_count}"


class Resume(models.Model):
    file = models.FileField(
        upload_to="resumes/",
        storage=RawMediaCloudinaryStorage(),
        validators=[validate_pdf_file],
        help_text=(
            "Admin-only resume file; it is not publicly served. Delete this "
            "record to remove its Cloudinary file, then add a replacement."
        ),
    )
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return "Resume"

    class Meta:
        verbose_name = "Resume"
        verbose_name_plural = "Resume"
