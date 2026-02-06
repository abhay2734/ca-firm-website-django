from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('website', '0003_add_whatsapp_to_sitesetting'),
    ]

    operations = [
        migrations.AddField(
            model_name='service',
            name='slug',
            field=models.SlugField(
                max_length=255,
                unique=True,
                null=True,     # 👈 TEMPORARILY ALLOW NULL
                blank=True,
                help_text='Auto-generated from service name',
            ),
        ),
    ]
