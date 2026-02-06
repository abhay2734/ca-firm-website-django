from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('website', '0004_add_slug_to_service'),
    ]

    operations = [
        migrations.AddField(
            model_name='service',
            name='updated_at',
            field=models.DateTimeField(
                auto_now=True,
                null=True
            ),
        ),
    ]
