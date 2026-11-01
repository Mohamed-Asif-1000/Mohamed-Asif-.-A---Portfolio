# Generated migration for the portfolio resume record.
import cloudinary_storage.storage
import portfolio.models
from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("portfolio", "0002_alter_certificate_category_alter_skill_proficiency"),
    ]

    operations = [
        migrations.CreateModel(
            name="Resume",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                (
                    "file",
                    models.FileField(
                        help_text="Upload a PDF. Replacing this file updates the public download.",
                        storage=cloudinary_storage.storage.RawMediaCloudinaryStorage(),
                        upload_to="resumes/",
                        validators=[portfolio.models.validate_pdf_file],
                    ),
                ),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={"verbose_name": "Resume", "verbose_name_plural": "Resume"},
        ),
    ]
